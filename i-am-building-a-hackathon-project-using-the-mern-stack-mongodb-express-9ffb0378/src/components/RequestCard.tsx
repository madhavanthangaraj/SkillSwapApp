import { ExchangeRequest } from '@/types';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Check, X, MessageCircle, User } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface RequestCardProps {
  request: ExchangeRequest;
  type: 'sent' | 'received';
  onAccept?: () => void;
  onReject?: () => void;
}

const statusColors: Record<string, string> = {
  pending: 'bg-warning/10 text-warning border-warning/20',
  accepted: 'bg-success/10 text-success border-success/20',
  rejected: 'bg-destructive/10 text-destructive border-destructive/20',
};

const RequestCard = ({ request, type, onAccept, onReject }: RequestCardProps) => {
  const navigate = useNavigate();
  const otherUser = type === 'sent' ? request.toUser : request.fromUser;

  return (
    <div className="rounded-xl border border-border bg-card p-5 shadow-card">
      <div className="flex items-start justify-between">
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-muted">
            <User className="h-5 w-5 text-muted-foreground" />
          </div>
          <div>
            <h4 className="font-display font-semibold text-foreground">{otherUser.name}</h4>
            <p className="text-sm text-muted-foreground">
              {type === 'sent' ? 'You offered' : 'Offers'}: <strong>{request.offeredSkill}</strong>
              {' → '}
              {type === 'sent' ? 'Requested' : 'Wants'}: <strong>{request.requestedSkill}</strong>
            </p>
          </div>
        </div>
        <Badge variant="outline" className={statusColors[request.status]}>
          {request.status}
        </Badge>
      </div>
      
      {request.message && (
        <p className="mt-3 rounded-md bg-muted/50 px-3 py-2 text-sm text-muted-foreground italic">
          "{request.message}"
        </p>
      )}

      <div className="mt-4 flex items-center gap-2">
        {type === 'received' && request.status === 'pending' && (
          <>
            <Button size="sm" onClick={onAccept}>
              <Check className="mr-1 h-4 w-4" /> Accept
            </Button>
            <Button size="sm" variant="outline" onClick={onReject}>
              <X className="mr-1 h-4 w-4" /> Reject
            </Button>
          </>
        )}
        {request.status === 'accepted' && (
          <Button size="sm" variant="outline" onClick={() => navigate(`/chat/${request._id}`)}>
            <MessageCircle className="mr-1 h-4 w-4" /> Chat
          </Button>
        )}
      </div>
    </div>
  );
};

export default RequestCard;
