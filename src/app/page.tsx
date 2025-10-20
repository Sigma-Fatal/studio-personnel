import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, MessageSquare, Briefcase, BarChart, PenTool } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { projects, services, testimonials } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import ProjectCard from '@/components/ProjectCard';
import TestimonialCard from '@/components/TestimonialCard';

const heroImage = PlaceHolderImages.find(p => p.id === 'hero-background');

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[80vh] min-h-[600px] w-full text-white">
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            fill
            className="object-cover"
            priority
            data-ai-hint={heroImage.imageHint}
          />
        )}
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 flex h-full flex-col items-center justify-center text-center p-4">
          <h1 className="font-headline text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter !leading-tight">
            Digital North:
          </h1>
          <p className="font-headline text-3xl md:text-5xl lg:text-6xl text-primary mt-2">
            Créativité & Technologie.
          </p>
          <p className="mt-6 max-w-2xl text-lg md:text-xl text-neutral-200">
            Votre partenaire digital à Madagascar. Nous transformons vos idées en expériences numériques inoubliables.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Button asChild size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
              <Link href="/contact">Travaillons ensemble <ArrowRight className="ml-2" /></Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
              <Link href="/projets">Découvrir nos projets</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-headline text-4xl md:text-5xl font-bold">Nos Services</h2>
            <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
              Des solutions sur-mesure pour propulser votre présence en ligne.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => {
              const serviceImage = PlaceHolderImages.find(p => p.id === service.imageId);
              return (
                <Card key={index} className="flex flex-col text-center items-center hover:shadow-lg transition-shadow duration-300">
                  <CardHeader>
                    {serviceImage && 
                      <div className="w-24 h-24 mb-4 relative">
                        <Image src={serviceImage.imageUrl} alt={service.title} layout="fill" objectFit="cover" className="rounded-full" data-ai-hint={serviceImage.imageHint} />
                      </div>
                    }
                    <CardTitle className="font-headline text-2xl">{service.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{service.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Recent Projects Section */}
      <section id="projets" className="py-16 md:py-24 bg-secondary/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-headline text-4xl md:text-5xl font-bold">Projets Récents</h2>
            <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
              Quelques exemples de notre savoir-faire.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.slice(0, 3).map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
          <div className="text-center mt-12">
            <Button asChild size="lg" variant="link" className="text-accent text-lg">
              <Link href="/projets">Voir tous les projets <ArrowRight className="ml-2" /></Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-headline text-4xl md:text-5xl font-bold">Ce que nos clients disent</h2>
            <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
              La satisfaction de nos clients est notre plus grande récompense.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <TestimonialCard key={index} testimonial={testimonial} />
            ))}
          </div>
        </div>
      </section>

      {/* Vision & Values Section */}
      <section className="py-16 md:py-24 bg-secondary/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-headline text-4xl md:text-5xl font-bold">Notre Vision & Valeurs</h2>
            <p className="mt-4 max-w-3xl mx-auto text-lg text-muted-foreground">
              Inspirés par la richesse du Nord de Madagascar, nous allions innovation digitale et authenticité culturelle pour créer des projets qui ont du sens.
            </p>
          </div>
          <div className="flex justify-center">
             <div className="relative w-full max-w-4xl h-64 md:h-96 rounded-lg overflow-hidden shadow-xl">
                <Image
                  src="https://picsum.photos/seed/madagascar/1200/600"
                  alt="Paysage du Nord de Madagascar"
                  layout="fill"
                  objectFit="cover"
                  data-ai-hint="madagascar landscape"
                />
             </div>
          </div>
        </div>
      </section>
      
      {/* Final CTA */}
      <section className="py-16 md:py-24 bg-background text-center">
        <div className="container mx-auto px-4">
          <h2 className="font-headline text-4xl md:text-5xl font-bold">Prêt à démarrer votre projet ?</h2>
          <p className="mt-4 max-w-xl mx-auto text-lg text-muted-foreground">
            Discutons de vos idées et voyons comment nous pouvons vous aider à atteindre vos objectifs.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row justify-center items-center gap-4">
            <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
              <Link href="/contact">Demander un devis gratuit</Link>
            </Button>
            <div className="flex items-center text-muted-foreground">
                <MessageSquare className="mr-2 h-5 w-5"/>
                <span>Ou dialoguez avec notre assistant IA</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
