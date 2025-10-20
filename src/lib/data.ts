import type { Project, Service, Testimonial, TeamMember, BlogPost } from '@/lib/definitions';
import { PlaceHolderImages } from './placeholder-images';

export const projects: Project[] = [
  {
    id: '1',
    slug: 'projet-alpha',
    title: 'Projet Alpha',
    description: 'Une application web moderne pour la gestion de clientèle.',
    longDescription: 'Le Projet Alpha était un défi passionnant. Le client avait besoin d\'une solution complète pour remplacer son système de CRM obsolète. Nous avons conçu et développé une application web full-stack, en utilisant Next.js pour le frontend et un backend robuste. L\'interface utilisateur a été conçue pour être intuitive et réactive, améliorant considérablement le flux de travail des employés.',
    tags: ['web', 'design', 'ia'],
    imageUrl: PlaceHolderImages.find(p => p.id === 'project-thumb-1')?.imageUrl ?? '',
    imageHint: 'web dashboard',
    date: '2023-10-15',
    client: 'Client A',
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Prisma'],
    results: "Augmentation de 40% de la productivité de l'équipe de vente."
  },
  {
    id: '2',
    slug: 'projet-beta',
    title: 'Projet Beta',
    description: 'Une application mobile innovante pour le secteur du tourisme.',
    longDescription: 'Pour le Projet Beta, nous avons créé une application mobile native pour iOS et Android qui sert de guide touristique interactif pour la région du Nord de Madagascar. L\'application intègre des cartes, des recommandations locales, la réalité augmentée pour les sites historiques et un système de réservation. Ce fut un projet complexe mais enrichissant qui met en valeur la beauté de notre région.',
    tags: ['design', 'seo'],
    imageUrl: PlaceHolderImages.find(p => p.id === 'project-thumb-2')?.imageUrl ?? '',
    imageHint: 'mobile interface',
    date: '2023-08-22',
    client: 'Client B',
    stack: ['React Native', 'Firebase', 'Mapbox', 'ViroReact'],
    results: "Plus de 10 000 téléchargements au cours des trois premiers mois."
  },
  {
    id: '3',
    slug: 'projet-gamma',
    title: 'Projet Gamma',
    description: 'Optimisation SEO et refonte pour un site e-commerce.',
    longDescription: 'Le Projet Gamma consistait à revitaliser un site e-commerce en difficulté. Nous avons effectué un audit SEO complet, identifié les problèmes techniques et de contenu, puis procédé à une refonte complète du site. L\'accent a été mis sur l\'amélioration de la vitesse de chargement, l\'expérience utilisateur mobile et la création de contenu de haute qualité pour attirer le trafic organique.',
    tags: ['web', 'seo'],
    imageUrl: PlaceHolderImages.find(p => p.id === 'project-thumb-3')?.imageUrl ?? '',
    imageHint: 'analytics chart',
    date: '2023-05-10',
    client: 'Client C',
    stack: ['Shopify', 'Next.js (Headless)', 'SEMRush', 'Ahrefs'],
    results: "Augmentation de 150% du trafic organique et de 75% des ventes en ligne."
  },
  {
    id: '4',
    slug: 'projet-delta',
    title: 'Projet Delta',
    description: 'Développement d\'un chatbot IA pour le service client.',
    longDescription: 'Le Projet Delta a vu la création d\'un assistant virtuel intelligent pour un grand fournisseur de services. Le chatbot, basé sur des technologies de traitement du langage naturel, est capable de répondre aux questions fréquentes, de guider les utilisateurs dans la résolution de problèmes et de transférer les conversations complexes à des agents humains. Cela a permis de réduire considérablement le temps d\'attente du support client.',
    tags: ['ia', 'web'],
    imageUrl: PlaceHolderImages.find(p => p.id === 'project-thumb-4')?.imageUrl ?? '',
    imageHint: 'ai chatbot',
    date: '2024-01-20',
    client: 'Client D',
    stack: ['Google AI Platform', 'Next.js', 'WebSocket'],
    results: "Réduction de 60% des demandes de support de niveau 1."
  },
];

export const services: Service[] = [
  {
    title: 'Développement Web',
    description: 'Création de sites et applications web performants, de la vitrine au e-commerce complexe.',
    imageId: 'service-web-dev',
  },
  {
    title: 'Design UI/UX',
    description: 'Interfaces intuitives et expériences utilisateur mémorables qui convertissent.',
    imageId: 'service-design',
  },
  {
    title: 'SEO & Marketing',
    description: 'Stratégies de référencement pour augmenter votre visibilité et attirer des clients qualifiés.',
    imageId: 'service-seo',
  },
  {
    title: 'Solutions IA',
    description: 'Intégration de l\'intelligence artificielle pour automatiser et optimiser vos processus.',
    imageId: 'service-ai',
  },
];

export const testimonials: Testimonial[] = [
  {
    quote: "Digital North a complètement transformé notre présence en ligne. Leur équipe est créative, professionnelle et incroyablement réactive. Je les recommande vivement !",
    name: 'Jean Dupont',
    title: 'CEO',
    company: 'Client A Inc.',
    avatarId: 'testimonial-avatar-1',
  },
  {
    quote: "Leur expertise en design et en expérience utilisateur est inégalée. Ils ont su comprendre nos besoins et livrer un produit qui dépasse nos attentes.",
    name: 'Marie Claire',
    title: 'Directrice Marketing',
    company: 'Client B Solutions',
    avatarId: 'testimonial-avatar-2',
  },
  {
    quote: "Le chatbot IA qu'ils ont développé pour nous a révolutionné notre service client. Un gain de temps et d'efficacité incroyable. Un vrai partenaire d'innovation.",
    name: 'Ahmed Salama',
    title: 'Responsable Opérations',
    company: 'Client D Services',
    avatarId: 'testimonial-avatar-3',
  },
];

export const teamMembers: TeamMember[] = [
  {
    name: 'Liana R.',
    role: 'Fondatrice & Chef de Projet',
    bio: 'Passionnée par la technologie et le potentiel de Madagascar, Liana dirige la vision stratégique de l\'agence avec une expertise en gestion de projet agile.',
    avatarId: 'team-member-1',
  },
  {
    name: 'Koto M.',
    role: 'Développeur Full-Stack Principal',
    bio: 'Architecte logiciel et expert en solutions cloud, Koto transforme les idées complexes en applications robustes et scalables.',
    avatarId: 'team-member-2',
  },
  {
    name: 'Fara H.',
    role: 'Designer UI/UX & Spécialiste IA',
    bio: 'Avec un œil pour l\'esthétique et une passion pour l\'IA, Fara crée des interfaces magnifiques et des expériences intelligentes qui ravissent les utilisateurs.',
    avatarId: 'team-member-3',
  },
];

export const blogPosts: BlogPost[] = [
  {
    id: '1',
    slug: 'pourquoi-nextjs-est-le-choix-ideal-pour-votre-prochain-projet',
    title: 'Pourquoi Next.js est le choix idéal pour votre prochain projet',
    excerpt: 'Découvrez les avantages du framework Next.js, de la performance à l\'expérience développeur, et pourquoi nous l\'avons adopté chez Digital North.',
    content: `
<p>Chez Digital North, le choix de nos outils n'est jamais laissé au hasard. Pour le développement d'applications web modernes, notre choix se porte très souvent sur <strong>Next.js</strong>. Mais pourquoi un tel engouement pour ce framework React ?</p>
<h3 class="font-headline text-2xl mt-6 mb-3">Performance et SEO au cœur de l'architecture</h3>
<p>L'un des plus grands atouts de Next.js est sa capacité à faire du rendu côté serveur (SSR) et de la génération de sites statiques (SSG). Concrètement, cela signifie des temps de chargement plus rapides pour vos utilisateurs et un référencement naturel (SEO) grandement amélioré, car les moteurs de recherche peuvent facilement indexer des pages pré-rendues.</p>
<pre><code class="language-javascript font-code">
// Exemple de page avec rendu côté serveur
export async function getServerSideProps(context) {
  const res = await fetch('https://api.example.com/data');
  const data = await res.json();

  return { props: { data } };
}
</code></pre>
<h3 class="font-headline text-2xl mt-6 mb-3">Une expérience développeur optimisée</h3>
<p>Next.js est livré avec une multitude de fonctionnalités qui simplifient la vie des développeurs : le rechargement rapide (Fast Refresh), le routage basé sur le système de fichiers, l'optimisation automatique des images, et bien plus encore. Cela nous permet de nous concentrer sur la création de fonctionnalités à valeur ajoutée pour nos clients, plutôt que sur la configuration complexe.</p>
<p>En conclusion, Next.js nous permet de construire des applications web rapides, robustes, et optimisées pour le SEO, tout en maintenant une productivité élevée. C'est un choix gagnant-gagnant pour nous et pour nos clients.</p>
    `,
    author: 'Koto M.',
    date: '2024-05-15',
    category: 'Tech',
    imageId: 'blog-post-1',
    comments: [
      { id: 1, author: 'Alice', content: 'Super article, très clair !', date: '2024-05-16' },
      { id: 2, author: 'Bob', content: 'Je suis d\'accord, Next.js est incroyable.', date: '2024-05-17' },
    ],
  },
  {
    id: '2',
    slug: 'lintelligence-artificielle-au-service-de-votre-entreprise',
    title: 'L\'intelligence artificielle au service de votre entreprise',
    excerpt: 'L\'IA n\'est plus de la science-fiction. Voyons comment des solutions concrètes comme les chatbots et l\'analyse de données peuvent transformer votre business.',
    content: `
<p>L'Intelligence Artificielle (IA) est sur toutes les lèvres, mais comment peut-elle concrètement aider votre entreprise ? Loin des clichés de science-fiction, l'IA offre des outils puissants pour améliorer l'efficacité, la prise de décision et l'expérience client.</p>
<h3 class="font-headline text-2xl mt-6 mb-3">Automatisation et Service Client</h3>
<p>L'un des cas d'usage les plus courants et les plus efficaces est le chatbot de service client. Comme celui que nous avons développé pour le <strong>Projet Delta</strong>, un chatbot peut gérer une grande partie des requêtes de premier niveau, 24h/24 et 7j/7. Cela libère vos équipes humaines pour qu'elles se concentrent sur les problèmes plus complexes, tout en offrant une réponse instantanée à vos clients.</p>
<h3 class="font-headline text-2xl mt-6 mb-3">Analyse de données et Insights</h3>
<p>Votre entreprise génère une quantité massive de données chaque jour. L'IA peut vous aider à analyser ces données pour en extraire des informations précieuses (insights). Par exemple, analyser le comportement des utilisateurs sur votre site pour optimiser les parcours de conversion, ou encore analyser les sentiments des commentaires clients pour identifier les points forts et les points faibles de vos produits.</p>
<p>Chez Digital North, nous croyons que l'IA est un levier de croissance majeur. Nous aidons nos clients à identifier les opportunités et à mettre en place des solutions IA sur-mesure qui ont un impact réel sur leur performance.</p>
    `,
    author: 'Fara H.',
    date: '2024-04-28',
    category: 'IA',
    imageId: 'blog-post-3',
    comments: [],
  },
  {
    id: '3',
    slug: 'les-cles-dun-design-reussi-en-2024',
    title: 'Les clés d\'un design UI/UX réussi en 2024',
    excerpt: 'Le design va bien au-delà de l\'esthétique. Il s\'agit de créer des expériences fluides et intuitives. Tour d\'horizon des bonnes pratiques actuelles.',
    content: `
<p>Un beau design est agréable à regarder, mais un excellent design est invisible. Il guide l'utilisateur vers son objectif de manière si naturelle qu'il ne s'en rend même pas compte. En 2024, les principes de l'UI/UX (User Interface / User Experience) sont plus importants que jamais pour se démarquer.</p>
<h3 class="font-headline text-2xl mt-6 mb-3">Simplicité et Clarté</h3>
<p>Le minimalisme reste une tendance forte. Moins il y a d'éléments à l'écran, plus l'utilisateur peut se concentrer sur l'essentiel. Chaque bouton, chaque texte, chaque image doit avoir une raison d'être. Pensez "Less is more".</p>
<h3 class="font-headline text-2xl mt-6 mb-3">L'accessibilité n'est pas une option</h3>
<p>Un design réussi est un design accessible à tous, y compris aux personnes en situation de handicap. Cela passe par des contrastes de couleurs suffisants, une navigation au clavier possible, des textes alternatifs pour les images (alt tags), etc. C'est non seulement une obligation morale, mais c'est aussi bénéfique pour le SEO et pour l'expérience de tous les utilisateurs.</p>
<h3 class="font-headline text-2xl mt-6 mb-3">Micro-interactions et Feedback</h3>
<p>Les micro-interactions sont ces petits détails animés qui confirment une action de l'utilisateur. Un bouton qui change subtilement d'aspect au survol, une icône qui s'anime après un clic... Ces éléments fournissent un feedback essentiel et rendent l'interface plus vivante et agréable à utiliser.</p>
    `,
    author: 'Fara H.',
    date: '2024-03-19',
    category: 'Design',
    imageId: 'blog-post-2',
    comments: [
      { id: 1, author: 'Charlie', content: 'Très bons rappels, merci !', date: '2024-03-20' },
    ],
  },
];
