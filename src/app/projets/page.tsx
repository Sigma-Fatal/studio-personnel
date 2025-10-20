'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { projects } from '@/lib/data';
import ProjectCard from '@/components/ProjectCard';

const allTags = ['tous', ...Array.from(new Set(projects.flatMap(p => p.tags)))];

export default function ProjectsPage() {
  const [filter, setFilter] = useState('tous');

  const filteredProjects = filter === 'tous'
    ? projects
    : projects.filter(p => p.tags.includes(filter));

  return (
    <div className="container mx-auto px-4 py-16 md:py-24">
      <div className="text-center mb-12">
        <h1 className="font-headline text-5xl md:text-6xl font-bold">Nos Réalisations</h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
          Explorez une sélection de projets qui illustrent notre expertise et notre créativité.
        </p>
      </div>

      <div className="flex justify-center flex-wrap gap-2 mb-12">
        {allTags.map(tag => (
          <Button
            key={tag}
            variant={filter === tag ? 'default' : 'outline'}
            onClick={() => setFilter(tag)}
            className="capitalize"
          >
            {tag}
          </Button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredProjects.map(project => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </div>
  );
}
