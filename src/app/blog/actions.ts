'use server';

import * as z from 'zod';
import { analyzeCommentSentiment } from '@/ai/flows/ai-comment-moderation';
import type { Comment } from '@/lib/definitions';

const formSchema = z.object({
  author: z.string().min(2),
  content: z.string().min(10),
});

type FormState = {
  success: boolean;
  comment?: Comment;
  error?: string;
};

// In a real app, this would interact with a database.
// For now, we simulate and return the created comment.
export async function submitComment(values: z.infer<typeof formSchema>): Promise<FormState> {
  const validatedFields = formSchema.safeParse(values);

  if (!validatedFields.success) {
    return { success: false, error: 'Invalid fields.' };
  }

  const { author, content } = validatedFields.data;

  try {
    const sentimentResult = await analyzeCommentSentiment({ commentText: content });

    const newComment: Comment = {
      id: Date.now(),
      author,
      content,
      date: new Date().toLocaleDateString('fr-FR'),
      sentiment: sentimentResult.sentiment,
    };
    
    console.log('New comment submitted:', newComment);
    console.log('Sentiment analysis:', sentimentResult);
    
    // Here you would save the comment and sentiment to your database.
    // e.g., await prisma.comment.create({ data: newComment });

    return { success: true, comment: newComment };
  } catch (error) {
    console.error('Error submitting comment:', error);
    return { success: false, error: 'Failed to analyze or save comment.' };
  }
}
