import Image from 'next/image';
import Link from 'next/link';
import { blogPosts } from '@/lib/data';
import { notFound } from 'next/navigation';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Calendar, User } from 'lucide-react';
import type { Metadata } from 'next';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import CommentSection from '../components/CommentSection';

type Props = {
  params: { slug: string };
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = blogPosts.find(p => p.slug === params.slug);
  if (!post) {
    return { title: 'Article non trouvé' };
  }
  return {
    title: `${post.title} | Digital North Blog`,
    description: post.excerpt,
  };
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = blogPosts.find(p => p.slug === params.slug);

  if (!post) {
    notFound();
  }

  const image = PlaceHolderImages.find(p => p.id === post.imageId);

  return (
    <div className="bg-background">
      <div className="container mx-auto px-4 py-16 md:py-24 max-w-4xl">
        <Button asChild variant="ghost" className="mb-8">
          <Link href="/blog"><ArrowLeft className="mr-2 h-4 w-4" /> Retour au blog</Link>
        </Button>
        <article>
          <header className="mb-8">
            <Badge variant="secondary" className="w-fit mb-4">{post.category}</Badge>
            <h1 className="font-headline text-4xl md:text-5xl font-bold !leading-tight">{post.title}</h1>
            <div className="flex items-center gap-6 mt-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <User className="h-4 w-4" />
                <span>{post.author}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                <span>{post.date}</span>
              </div>
            </div>
          </header>

          {image && (
            <div className="relative h-64 md:h-80 lg:h-96 w-full rounded-lg overflow-hidden shadow-lg mb-8">
              <Image
                src={image.imageUrl}
                alt={post.title}
                fill
                className="object-cover"
                data-ai-hint={image.imageHint}
              />
            </div>
          )}

          <div
            className="prose prose-lg max-w-none text-foreground prose-headings:font-headline prose-headings:text-foreground prose-a:text-primary prose-strong:text-foreground prose-code:font-code prose-code:bg-secondary prose-code:p-1 prose-code:rounded-md prose-pre:bg-secondary prose-pre:p-4 prose-pre:rounded-lg"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />
        </article>

        <CommentSection initialComments={post.comments} />
      </div>
    </div>
  );
}
