export type Project = {
  id: string;
  title: string;
  slug: string;
  description: string;
  longDescription: string;
  tags: string[];
  imageUrl: string;
  imageHint: string;
  date: string;
  client: string;
  stack: string[];
  results: string;
};

export type Service = {
  title: string;
  description: string;
  imageId: string;
};

export type Testimonial = {
  quote: string;
  name: string;
  title: string;
  company: string;
  avatarId: string;
};

export type TeamMember = {
  name: string;
  role: string;
  bio: string;
  avatarId: string;
};

export type BlogPost = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  date: string;
  category: string;
  imageId: string;
  comments: Comment[];
};

export type Comment = {
  id: number;
  author: string;
  content: string;
  date: string;
  sentiment?: 'positive' | 'neutral' | 'negative';
};
