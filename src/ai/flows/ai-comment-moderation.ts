'use server';

/**
 * @fileOverview AI-powered comment moderation flow.
 *
 * Implements sentiment analysis for blog comments to assist administrators in moderation.
 *
 * - analyzeCommentSentiment - Analyzes the sentiment of a comment.
 * - AnalyzeCommentSentimentInput - Input schema for the analysis.
 * - AnalyzeCommentSentimentOutput - Output schema for the analysis.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeCommentSentimentInputSchema = z.object({
  commentText: z.string().describe('The text content of the comment to be analyzed.'),
});
export type AnalyzeCommentSentimentInput = z.infer<typeof AnalyzeCommentSentimentInputSchema>;

const AnalyzeCommentSentimentOutputSchema = z.object({
  sentiment: z
    .enum(['positive', 'neutral', 'negative'])
    .describe('The sentiment of the comment (positive, neutral, or negative).'),
  confidence: z
    .number()
    .min(0)
    .max(1)
    .describe('Confidence score (0 to 1) of the sentiment analysis.'),
});
export type AnalyzeCommentSentimentOutput = z.infer<typeof AnalyzeCommentSentimentOutputSchema>;

export async function analyzeCommentSentiment(
  input: AnalyzeCommentSentimentInput
): Promise<AnalyzeCommentSentimentOutput> {
  return analyzeCommentSentimentFlow(input);
}

const analyzeCommentSentimentPrompt = ai.definePrompt({
  name: 'analyzeCommentSentimentPrompt',
  input: {schema: AnalyzeCommentSentimentInputSchema},
  output: {schema: AnalyzeCommentSentimentOutputSchema},
  prompt: `Analyze the sentiment of the following comment and determine if it is positive, neutral, or negative. Also, provide a confidence score for your analysis between 0 and 1.

Comment: {{{commentText}}}

Output in JSON format as described by output schema.`,
});

const analyzeCommentSentimentFlow = ai.defineFlow(
  {
    name: 'analyzeCommentSentimentFlow',
    inputSchema: AnalyzeCommentSentimentInputSchema,
    outputSchema: AnalyzeCommentSentimentOutputSchema,
  },
  async input => {
    const {output} = await analyzeCommentSentimentPrompt(input);
    return output!;
  }
);
