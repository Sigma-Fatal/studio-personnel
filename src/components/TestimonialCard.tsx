import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import type { Testimonial } from '@/lib/definitions';
import { PlaceHolderImages } from '@/lib/placeholder-images';

interface TestimonialCardProps {
  testimonial: Testimonial;
}

export default function TestimonialCard({ testimonial }: TestimonialCardProps) {
  const avatar = PlaceHolderImages.find(p => p.id === testimonial.avatarId);

  return (
    <Card className="h-full">
      <CardContent className="pt-6 h-full flex flex-col justify-between">
        <blockquote className="text-lg italic border-l-4 border-primary pl-4 mb-4 text-muted-foreground">
          "{testimonial.quote}"
        </blockquote>
        <div className="flex items-center gap-4 mt-4">
          {avatar && (
            <Avatar>
              <AvatarImage src={avatar.imageUrl} alt={testimonial.name} data-ai-hint="person avatar" />
              <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
            </Avatar>
          )}
          <div>
            <p className="font-semibold">{testimonial.name}</p>
            <p className="text-sm text-muted-foreground">{testimonial.title}, {testimonial.company}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
