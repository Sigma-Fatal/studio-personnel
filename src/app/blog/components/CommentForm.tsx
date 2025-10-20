'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { submitComment } from '../actions';
import type { Comment } from '@/lib/definitions';

const formSchema = z.object({
  author: z.string().min(2, 'Le nom doit contenir au moins 2 caractères.'),
  content: z.string().min(10, 'Le commentaire doit contenir au moins 10 caractères.'),
});

interface CommentFormProps {
  onCommentAdded: (comment: Comment) => void;
}

export default function CommentForm({ onCommentAdded }: CommentFormProps) {
  const { toast } = useToast();
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      author: '',
      content: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    const result = await submitComment(values);

    if (result.success && result.comment) {
      toast({
        title: 'Commentaire soumis !',
        description: `Merci, ${result.comment.author}. Votre commentaire est en attente d'approbation. Sentiment détecté : ${result.comment.sentiment}.`,
      });
      // In a real app, this would wait for moderation.
      // Here we add it directly to show the functionality.
      onCommentAdded(result.comment);
      form.reset();
    } else {
      toast({
        title: 'Erreur',
        description: result.error || "Une erreur s'est produite.",
        variant: 'destructive',
      });
    }
  }

  return (
    <div className="mb-8 p-6 border rounded-lg bg-secondary/50">
      <h3 className="font-headline text-xl mb-4">Laissez un commentaire</h3>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <FormField
            control={form.control}
            name="author"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Votre nom</FormLabel>
                <FormControl>
                  <Input placeholder="Jean Dupont" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="content"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Votre commentaire</FormLabel>
                <FormControl>
                  <Textarea placeholder="Votre message..." {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button type="submit" disabled={form.formState.isSubmitting}>
            {form.formState.isSubmitting ? 'Envoi en cours...' : 'Envoyer le commentaire'}
          </Button>
        </form>
      </Form>
    </div>
  );
}
