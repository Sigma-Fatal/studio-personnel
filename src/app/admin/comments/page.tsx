import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { blogPosts } from '@/lib/data';
import { Button } from '@/components/ui/button';

export default function AdminCommentsPage() {
  const allComments = blogPosts.flatMap(post => post.comments.map(comment => ({ ...comment, postTitle: post.title })));

  return (
    <div className="space-y-6">
      <h1 className="font-headline text-3xl font-bold">Modération des Commentaires</h1>

      <Card>
        <CardHeader>
          <CardTitle>Commentaires en attente</CardTitle>
          <CardDescription>
            Approuvez ou supprimez les commentaires laissés par les visiteurs.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {allComments.length > 0 ? (
            <div className="space-y-4">
              {allComments.map(comment => (
                <div key={comment.id} className="p-4 border rounded-lg flex items-start justify-between">
                  <div>
                    <p className="font-semibold">{comment.author} <span className="text-sm font-normal text-muted-foreground">a commenté sur "{comment.postTitle}"</span></p>
                    <p className="text-muted-foreground mt-1">"{comment.content}"</p>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">Approuver</Button>
                    <Button variant="destructive" size="sm">Supprimer</Button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-muted-foreground text-center">Aucun commentaire en attente.</p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
