import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { teamMembers } from '@/lib/data';
import { Award, Code, Eye, Target } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

const aboutBanner = PlaceHolderImages.find(p => p.id === 'about-us-banner');
const technologies = ['Next.js', 'React', 'TypeScript', 'Node.js', 'Prisma', 'PostgreSQL', 'Tailwind CSS', 'Framer Motion', 'Google AI', 'Firebase', 'Vercel'];

export default function AboutPage() {
  return (
    <div>
      <section className="relative h-64 md:h-80 w-full bg-primary">
        {aboutBanner && (
          <Image
            src={aboutBanner.imageUrl}
            alt={aboutBanner.description}
            fill
            className="object-cover"
            data-ai-hint={aboutBanner.imageHint}
          />
        )}
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 flex h-full flex-col items-center justify-center text-center p-4">
          <h1 className="font-headline text-5xl md:text-7xl font-bold text-white">
            À Propos de Digital North
          </h1>
          <p className="mt-4 max-w-2xl text-lg md:text-xl text-neutral-200">
            L'innovation digitale, inspirée par Madagascar.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-headline text-4xl font-bold mb-4">Notre Histoire</h2>
              <p className="text-lg text-muted-foreground mb-4">
                Fondée avec la conviction que la technologie peut être un puissant moteur de développement, Digital North est née de la passion pour l'innovation et d'un profond attachement à Madagascar. Nous sommes une équipe de créatifs, de développeurs et de stratèges qui croient en la construction de solutions numériques qui ne sont pas seulement fonctionnelles, mais aussi significatives.
              </p>
              <p className="text-lg text-muted-foreground">
                Notre approche unique combine une expertise technique de pointe avec une compréhension intime des dynamiques locales et internationales, nous permettant de créer des ponts entre les cultures et les marchés.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium font-body">Mission</CardTitle>
                  <Target className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">Fournir des solutions digitales exceptionnelles qui génèrent de la valeur et de l'impact.</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium font-body">Vision</CardTitle>
                  <Eye className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">Devenir un leader de l'innovation digitale en Afrique, reconnu pour sa créativité et son éthique.</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-secondary/50">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-headline text-4xl font-bold mb-12">Rencontrez l'Équipe</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {teamMembers.map(member => {
              const avatar = PlaceHolderImages.find(p => p.id === member.avatarId);
              return (
                <div key={member.name} className="flex flex-col items-center">
                  {avatar && (
                     <Avatar className="h-32 w-32 mb-4 border-4 border-background shadow-lg">
                      <AvatarImage src={avatar.imageUrl} alt={member.name} data-ai-hint={avatar.imageHint} />
                      <AvatarFallback>{member.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                  )}
                  <h3 className="font-headline text-2xl font-semibold">{member.name}</h3>
                  <p className="text-primary font-medium">{member.role}</p>
                  <p className="mt-2 text-sm text-muted-foreground">{member.bio}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-headline text-4xl font-bold mb-4">Compétences & Outils</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground mb-12">
            Nous utilisons les technologies les plus modernes et éprouvées pour construire des produits de haute qualité.
          </p>
          <div className="flex flex-wrap justify-center gap-4 max-w-4xl mx-auto">
            {technologies.map(tech => (
              <div key={tech} className="flex items-center gap-2 bg-secondary/80 text-secondary-foreground rounded-full px-4 py-2 text-sm font-medium">
                <Code className="h-4 w-4" />
                <span>{tech}</span>
              </div>
            ))}
          </div>
          <div className="mt-16">
            <Button asChild size="lg" variant="outline">
              <Link href="/brochure.pdf" target="_blank">Télécharger notre brochure PDF</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
