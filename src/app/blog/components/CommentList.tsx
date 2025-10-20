import type { Comment } from '@/lib/definitions';
import { MessageCircle } from 'lucide-react';

interface CommentListProps {
  comments: Comment[];
}

export default function CommentList({ comments }: CommentListProps) {
  if (comments.length === 0) {
    return <p className="text-muted-foreground mt-4">Soyez le premier à commenter !</p>;
  }

  return (
    <div className="space-y-6">
      {comments.map(comment => (
        <div key={comment.id} className="flex gap-4">
          <div className="bg-muted rounded-full h-10 w-10 flex-shrink-0 flex items-center justify-center">
            <MessageCircle className="h-5 w-5 text-muted-foreground" />
          </div>
          <div className="flex-grow">
            <div className="flex items-center gap-2">
              <p className="font-semibold">{comment.author}</p>
              <span className="text-xs text-muted-foreground">&bull;</span>
              <p className="text-xs text-muted-foreground">{comment.date}</p>
            </div>
            <p className="text-muted-foreground mt-1">{comment.content}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
