import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, Calendar, User } from 'lucide-react';
import type { BlogPost } from '@/lib/definitions';
import { PlaceHolderImages } from '@/lib/placeholder-images';

interface BlogPostCardProps {
  post: BlogPost;
}

export default function BlogPostCard({ post }: BlogPostCardProps) {
  const image = PlaceHolderImages.find(p => p.id === post.imageId);
  return (
    <Card className="flex flex-col overflow-hidden group transition-all duration-300 hover:shadow-xl">
      <Link href={`/blog/${post.slug}`} className="flex flex-col h-full">
        {image && (
          <div className="relative h-48 w-full overflow-hidden">
            <Image
              src={image.imageUrl}
              alt={post.title}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-105"
              data-ai-hint={image.imageHint}
            />
          </div>
        )}
        <CardHeader>
          <Badge variant="secondary" className="w-fit mb-2">{post.category}</Badge>
          <CardTitle className="font-headline text-2xl group-hover:text-primary transition-colors">{post.title}</CardTitle>
        </CardHeader>
        <CardContent className="flex-grow">
          <p className="text-muted-foreground">{post.excerpt}</p>
        </CardContent>
        <CardFooter className="flex flex-col items-start gap-4">
            <div className="flex items-center text-sm font-semibold text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                Lire la suite <ArrowRight className="ml-1 h-4 w-4" />
            </div>
            <div className="flex items-center gap-4 text-xs text-muted-foreground">
                <div className="flex items-center gap-1">
                    <User className="h-3 w-3" />
                    <span>{post.author}</span>
                </div>
                <div className="flex items-center gap-1">
                    <Calendar className="h-3 w-3" />
                    <span>{post.date}</span>
                </div>
            </div>
        </CardFooter>
      </Link>
    </Card>
  );
}
