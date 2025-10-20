'use server';

import * as z from 'zod';
import { aiLeadPrequalificationChatbot } from '@/ai/flows/ai-lead-prequalification-chatbot';

const contactFormSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  message: z.string().min(10),
});

export async function sendContactMessage(values: z.infer<typeof contactFormSchema>) {
  const validatedFields = contactFormSchema.safeParse(values);

  if (!validatedFields.success) {
    return { success: false, error: 'Champs invalides.' };
  }

  console.log('Nouveau message de contact:', validatedFields.data);

  // In a real app, you would use React-email and Inngest here
  // await sendEmail({ to: 'admin@digitalnorth.com', ... });
  // await inngest.send({ name: 'notify.admin.contact', data: ... });

  return { success: true };
}


const chatbotSchema = z.object({
  query: z.string().min(1),
});

export async function getChatbotResponse(values: z.infer<typeof chatbotSchema>) {
    const validatedFields = chatbotSchema.safeParse(values);

    if (!validatedFields.success) {
        return { success: false, error: 'La requête est vide.' };
    }

    try {
        const result = await aiLeadPrequalificationChatbot({ query: validatedFields.data.query });
        return { success: true, response: result.response };
    } catch (error) {
        console.error("Error getting chatbot response:", error);
        return { success: false, error: "Désolé, une erreur s'est produite avec l'assistant IA." };
    }
}
