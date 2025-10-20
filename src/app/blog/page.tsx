'use client';

import { useState } from 'react';
import { blogPosts } from '@/lib/data';
import BlogPostCard from '@/components/BlogPostCard';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const allCategories = ['toutes', ...Array.from(new Set(blogPosts.map(p => p.category)))];

export default function BlogPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [category, setCategory] = useState('toutes');

  const filteredPosts = blogPosts.filter(post => {
    const matchesCategory = category === 'toutes' || post.category === category;
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          post.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="container mx-auto px-4 py-16 md:py-24">
      <header className="text-center mb-12">
        <h1 className="font-headline text-5xl md:text-6xl font-bold">Notre Blog</h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
          Actualités, tutoriels et réflexions sur la technologie, le design et le marketing digital.
        </p>
      </header>

      <div className="flex flex-col md:flex-row gap-4 mb-12">
        <div className="relative flex-grow">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Rechercher des articles..."
            className="pl-10"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <Select value={category} onValueChange={setCategory}>
          <SelectTrigger className="w-full md:w-[180px]">
            <SelectValue placeholder="Catégories" />
          </SelectTrigger>
          <SelectContent>
            {allCategories.map(cat => (
              <SelectItem key={cat} value={cat} className="capitalize">{cat}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        <main className="md:col-span-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {filteredPosts.length > 0 ? (
              filteredPosts.map(post => <BlogPostCard key={post.id} post={post} />)
            ) : (
              <p className="lg:col-span-2 text-center text-muted-foreground">Aucun article ne correspond à votre recherche.</p>
            )}
          </div>
        </main>
        <aside className="md:col-span-4">
            <Card className="sticky top-24">
                <CardHeader>
                    <CardTitle className="font-headline text-2xl">Abonnez-vous à la newsletter</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground mb-4">Recevez nos derniers articles directement dans votre boîte de réception.</p>
                    <form className="flex flex-col gap-2">
                        <Input type="email" placeholder="Votre email" required />
                        <Button type="submit">S'abonner</Button>
                    </form>
                </CardContent>
            </Card>
        </aside>
      </div>
    </div>
  );
}
