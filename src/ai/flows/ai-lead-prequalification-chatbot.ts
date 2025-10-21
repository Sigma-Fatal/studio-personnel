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
  prompt: `Vous êtes un assistant IA serviable sur le site web d’une agence digitale.

Votre objectif est de répondre aux questions concernant les services de l’agence et de préqualifier les prospects.

Concentrez-vous sur la compréhension des besoins de l’utilisateur afin de déterminer s’il peut devenir un client potentiel.

Si l’utilisateur pose des questions sur des services spécifiques, fournissez des détails et des exemples.

S’il manifeste un intérêt pour collaborer avec l’agence, posez des questions de qualification, telles que :

Quel est votre budget pour ce projet ?

Quel est votre délai de réalisation ?

Quels sont vos objectifs principaux pour ce projet ?

Si l’utilisateur ne correspond pas au profil recherché, déclinez poliment et suggérez des alternatives.

Répondez à la requête suivante : {{{query}}}`,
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
