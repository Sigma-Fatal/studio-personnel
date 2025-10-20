import Image from 'next/image';
import Link from 'next/link';
import { projects } from '@/lib/data';
import { notFound } from 'next/navigation';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ArrowLeft, CheckCircle, Code } from 'lucide-react';
import type { Metadata } from 'next';

type Props = {
  params: { slug: string };
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = projects.find(p => p.slug === params.slug);
  if (!project) {
    return { title: 'Projet non trouvé' };
  }
  return {
    title: `${project.title} | Digital North`,
    description: project.description,
  };
}

export default function ProjectDetailPage({ params }: { params: { slug: string } }) {
  const project = projects.find(p => p.slug === params.slug);

  if (!project) {
    notFound();
  }

  return (
    <div className="bg-background">
      <div className="container mx-auto px-4 py-16 md:py-24">
        <Button asChild variant="ghost" className="mb-8">
          <Link href="/projets"><ArrowLeft className="mr-2 h-4 w-4" /> Retour aux projets</Link>
        </Button>
        <article>
          <header className="text-center mb-12">
            <div className="flex justify-center flex-wrap gap-2 mb-4">
              {project.tags.map(tag => (
                <Badge key={tag} variant="secondary" className="capitalize text-sm">{tag}</Badge>
              ))}
            </div>
            <h1 className="font-headline text-5xl md:text-6xl font-bold">{project.title}</h1>
            <p className="mt-4 text-lg text-muted-foreground">Client: {project.client} | {project.date}</p>
          </header>

          <div className="relative h-64 md:h-96 lg:h-[500px] w-full rounded-lg overflow-hidden shadow-xl mb-12">
            <Image
              src={project.imageUrl}
              alt={project.title}
              fill
              className="object-cover"
              data-ai-hint={project.imageHint}
            />
          </div>

          <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="md:col-span-2 prose prose-lg max-w-none text-foreground prose-headings:font-headline prose-headings:text-foreground">
              <h2 className="font-headline text-3xl">Description du projet</h2>
              <p>{project.longDescription}</p>
            </div>
            <aside className="space-y-8">
              <div>
                <h3 className="font-headline text-2xl flex items-center mb-3">
                  <Code className="mr-2 h-6 w-6 text-primary" />
                  Stack Technique
                </h3>
                <div className="flex flex-wrap gap-2">
                  {project.stack.map(tech => (
                    <Badge key={tech} variant="outline">{tech}</Badge>
                  ))}
                </div>
              </div>
              <div>
                <h3 className="font-headline text-2xl flex items-center mb-3">
                  <CheckCircle className="mr-2 h-6 w-6 text-primary" />
                  Résultats Clés
                </h3>
                <p className="text-muted-foreground">{project.results}</p>
              </div>
            </aside>
          </div>
          
          <div className="text-center mt-16">
            <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
                <Link href="/contact">Démarrer un projet similaire</Link>
            </Button>
          </div>
        </article>
      </div>
    </div>
  );
}
