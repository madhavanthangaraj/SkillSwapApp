import { useEffect, useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { api } from '@/services/api';
import { Link } from 'react-router-dom';
import { BookOpen, Users, Calendar, ArrowLeftRight, ArrowRight } from 'lucide-react';

const DashboardPage = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState({ totalSkills: 0, pendingRequests: 0, acceptedExchanges: 0, upcomingSessions: 0 });

  useEffect(() => {
    if (user) {
      api.getDashboardStats(user._id).then(setStats);
    }
  }, [user]);

  const statCards = [
    { label: 'My Skills', value: stats.totalSkills, icon: BookOpen, color: 'bg-primary/10 text-primary', link: '/skills' },
    { label: 'Pending Requests', value: stats.pendingRequests, icon: ArrowLeftRight, color: 'bg-warning/10 text-warning', link: '/requests' },
    { label: 'Active Exchanges', value: stats.acceptedExchanges, icon: Users, color: 'bg-success/10 text-success', link: '/requests' },
    { label: 'Upcoming Sessions', value: stats.upcomingSessions, icon: Calendar, color: 'bg-info/10 text-info', link: '/sessions' },
  ];

  return (
    <div className="container mx-auto max-w-5xl px-4 py-8">
      {/* Welcome */}
      <div className="mb-8">
        <h1 className="font-display text-3xl font-bold text-foreground">
          Welcome back, {user?.name?.split(' ')[0]}! 👋
        </h1>
        <p className="mt-1 text-muted-foreground">Here's what's happening with your skill exchanges.</p>
      </div>

      {/* Stats */}
      <div className="mb-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {statCards.map(stat => (
          <Link
            key={stat.label}
            to={stat.link}
            className="group rounded-xl border border-border bg-card p-5 shadow-card transition-all hover:shadow-elevated"
          >
            <div className={`mb-3 flex h-10 w-10 items-center justify-center rounded-lg ${stat.color}`}>
              <stat.icon className="h-5 w-5" />
            </div>
            <p className="font-display text-2xl font-bold text-foreground">{stat.value}</p>
            <p className="text-sm text-muted-foreground">{stat.label}</p>
          </Link>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="rounded-xl border border-border bg-card p-6 shadow-card">
        <h2 className="font-display text-lg font-semibold text-foreground">Quick Actions</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { label: 'Find Skill Matches', desc: 'Discover users with matching skills', link: '/search' },
            { label: 'Add a Skill', desc: 'List a new skill to teach or learn', link: '/skills' },
            { label: 'View Requests', desc: 'Check pending exchange requests', link: '/requests' },
          ].map(action => (
            <Link
              key={action.label}
              to={action.link}
              className="group flex items-center justify-between rounded-lg border border-border p-4 transition-all hover:border-primary/30 hover:bg-primary/5"
            >
              <div>
                <p className="font-medium text-foreground">{action.label}</p>
                <p className="text-sm text-muted-foreground">{action.desc}</p>
              </div>
              <ArrowRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-primary" />
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
