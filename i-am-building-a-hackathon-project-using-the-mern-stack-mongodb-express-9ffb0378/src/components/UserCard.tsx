import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { MatchedUser } from '@/types';
import { User, MessageSquare } from 'lucide-react';

interface UserCardProps {
  user: MatchedUser;
  onSendRequest?: () => void;
}

const UserCard = ({ user, onSendRequest }: UserCardProps) => {
  return (
    <div className="rounded-xl border border-border bg-card p-5 shadow-card transition-all hover:shadow-elevated">
      <div className="flex items-start gap-4">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary/10">
          <User className="h-6 w-6 text-primary" />
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <h3 className="font-display font-semibold text-foreground">{user.name}</h3>
            {user.matchScore > 0 && (
              <Badge className="gradient-primary text-xs text-primary-foreground border-0">
                {user.matchScore} match{user.matchScore > 1 ? 'es' : ''}
              </Badge>
            )}
          </div>
          <p className="mt-0.5 text-sm text-muted-foreground">{user.location}</p>
          {user.bio && <p className="mt-2 text-sm text-foreground/80">{user.bio}</p>}
          
          <div className="mt-3 space-y-2">
            {user.matchingTeachSkills.length > 0 && (
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-xs text-muted-foreground">Can teach you:</span>
                {user.matchingTeachSkills.map(s => (
                  <Badge key={s} variant="default" className="text-xs">{s}</Badge>
                ))}
              </div>
            )}
            {user.matchingLearnSkills.length > 0 && (
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-xs text-muted-foreground">Wants to learn:</span>
                {user.matchingLearnSkills.map(s => (
                  <Badge key={s} variant="secondary" className="text-xs">{s}</Badge>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
      {onSendRequest && (
        <div className="mt-4 flex justify-end">
          <Button size="sm" onClick={onSendRequest}>
            <MessageSquare className="mr-1.5 h-4 w-4" />
            Send Request
          </Button>
        </div>
      )}
    </div>
  );
};

export default UserCard;
