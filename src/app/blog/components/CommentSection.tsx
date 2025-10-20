'use client';

import { useState } from 'react';
import type { Comment } from '@/lib/definitions';
import CommentForm from './CommentForm';
import CommentList from './CommentList';
import { Separator } from '@/components/ui/separator';

interface CommentSectionProps {
  initialComments: Comment[];
}

export default function CommentSection({ initialComments }: CommentSectionProps) {
  const [comments, setComments] = useState<Comment[]>(initialComments);

  const handleCommentAdded = (newComment: Comment) => {
    setComments(prevComments => [newComment, ...prevComments]);
  };

  return (
    <section className="mt-16">
      <Separator />
      <div className="mt-8">
        <h2 className="font-headline text-3xl font-bold mb-6">Commentaires ({comments.length})</h2>
        <CommentForm onCommentAdded={handleCommentAdded} />
        <CommentList comments={comments} />
      </div>
    </section>
  );
}
