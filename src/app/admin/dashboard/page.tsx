import { AreaChart, Package, FileText, MessageSquare, Eye } from 'lucide-react';
import StatsCard from './components/StatsCard';
import DashboardChart from './components/DashboardChart';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const stats = [
  {
    title: 'Visites (30j)',
    value: '10,482',
    change: '+15.2%',
    icon: Eye,
  },
  {
    title: 'Projets',
    value: '12',
    change: '+2',
    icon: Package,
  },
  {
    title: 'Articles de blog',
    value: '28',
    change: '+5',
    icon: FileText,
  },
  {
    title: 'Nouveaux Messages',
    value: '7',
    change: '-3',
    icon: MessageSquare,
  },
];

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <h1 className="font-headline text-3xl font-bold">Tableau de bord</h1>
      
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, index) => (
          <StatsCard key={index} {...stat} />
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Statistiques des visites</CardTitle>
        </CardHeader>
        <CardContent>
          <DashboardChart />
        </CardContent>
      </Card>
    </div>
  );
}
