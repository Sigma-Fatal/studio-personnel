import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import ContactForm from './components/ContactForm';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { MessageSquare, Phone, Mail, Calendar } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const contactBanner = PlaceHolderImages.find(p => p.id === 'contact-banner');

const contactChannels = [
    {
        icon: Mail,
        title: "Email",
        contact: "contact@digitalnorth.com",
        href: "mailto:contact@digitalnorth.com",
        cta: "Envoyer un email"
    },
    {
        icon: Phone,
        title: "Téléphone / WhatsApp",
        contact: "+261 34 00 000 00",
        href: "https://wa.me/261340000000",
        cta: "Discuter sur WhatsApp"
    },
    {
        icon: Calendar,
        title: "Planifier un appel",
        contact: "Réservez un créneau",
        href: "#",
        cta: "Voir les disponibilités"
    }
];

export default function ContactPage() {
  return (
    <div>
      <section className="relative h-64 md:h-80 w-full bg-primary">
        {contactBanner && (
          <Image
            src={contactBanner.imageUrl}
            alt={contactBanner.description}
            fill
            className="object-cover"
            data-ai-hint={contactBanner.imageHint}
          />
        )}
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 flex h-full flex-col items-center justify-center text-center p-4">
          <h1 className="font-headline text-5xl md:text-7xl font-bold text-white">
            Contactez-nous
          </h1>
          <p className="mt-4 max-w-2xl text-lg md:text-xl text-neutral-200">
            Une question ? Une idée de projet ? Nous sommes là pour vous aider.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
            <div className="lg:col-span-3">
              <h2 className="font-headline text-3xl font-bold mb-2">Envoyez-nous un message</h2>
              <p className="text-muted-foreground mb-6">Ou utilisez notre chatbot IA pour une réponse instantanée.</p>
              <ContactForm />
            </div>
            <div className="lg:col-span-2">
                <h2 className="font-headline text-3xl font-bold mb-6">Autres moyens de contact</h2>
                <div className="space-y-4">
                    {contactChannels.map((channel, index) => (
                        <Card key={index}>
                            <CardHeader className="flex flex-row items-center justify-between pb-2">
                                <CardTitle className="text-lg font-headline">{channel.title}</CardTitle>
                                <channel.icon className="h-5 w-5 text-muted-foreground" />
                            </CardHeader>
                            <CardContent>
                                <p className="font-semibold">{channel.contact}</p>
                                <Button asChild variant="link" className="p-0 h-auto mt-2 text-primary">
                                    <Link href={channel.href} target="_blank">{channel.cta}</Link>
                                </Button>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
