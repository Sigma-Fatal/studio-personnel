'use server';
/**
 * @fileOverview An AI chatbot flow for prequalifying leads on the contact page.
 *
 * - aiLeadPrequalificationChatbot - A function that handles the chatbot interaction.
 * - AILeadPrequalificationChatbotInput - The input type for the aiLeadPrequalificationChatbot function.
 * - AILeadPrequalificationChatbotOutput - The return type for the aiLeadPrequalificationChatbot function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AILeadPrequalificationChatbotInputSchema = z.object({
  query: z.string().describe('The user query to the chatbot.'),
});
export type AILeadPrequalificationChatbotInput = z.infer<typeof AILeadPrequalificationChatbotInputSchema>;

const AILeadPrequalificationChatbotOutputSchema = z.object({
  response: z.string().describe('The response from the chatbot.'),
});
export type AILeadPrequalificationChatbotOutput = z.infer<typeof AILeadPrequalificationChatbotOutputSchema>;

export async function aiLeadPrequalificationChatbot(input: AILeadPrequalificationChatbotInput): Promise<AILeadPrequalificationChatbotOutput> {
  return aiLeadPrequalificationChatbotFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiLeadPrequalificationChatbotPrompt',
  input: {schema: AILeadPrequalificationChatbotInputSchema},
  output: {schema: AILeadPrequalificationChatbotOutputSchema},
  prompt: `You are a helpful AI assistant on a digital agency website.

  Your goal is to answer questions about the agency's services and prequalify leads.

  Focus on understanding the user's needs and determining if they are a potential client.

  If the user asks about specific services, provide details and examples.
  If the user expresses interest in working with the agency, ask qualifying questions like:
  - What is your budget for this project?
  - What is your timeline for this project?
  - What are your key goals for this project?

  If the user is not a good fit, politely decline and suggest alternatives.

  Respond to the following query: {{{query}}}`,
});

const aiLeadPrequalificationChatbotFlow = ai.defineFlow(
  {
    name: 'aiLeadPrequalificationChatbotFlow',
    inputSchema: AILeadPrequalificationChatbotInputSchema,
    outputSchema: AILeadPrequalificationChatbotOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
