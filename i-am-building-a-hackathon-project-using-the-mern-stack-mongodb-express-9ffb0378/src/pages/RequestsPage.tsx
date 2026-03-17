import { useState, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import { api } from '@/services/api';
import { ExchangeRequest } from '@/types';
import RequestCard from '@/components/RequestCard';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const RequestsPage = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [sent, setSent] = useState<ExchangeRequest[]>([]);
  const [received, setReceived] = useState<ExchangeRequest[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      api.getRequests(user._id).then(r => {
        setSent(r.sent);
        setReceived(r.received);
        setLoading(false);
      });
    }
  }, [user]);

  const handleAccept = async (id: string) => {
    await api.updateRequestStatus(id, 'accepted');
    setReceived(received.map(r => r._id === id ? { ...r, status: 'accepted' } : r));
    toast({ title: 'Request accepted!' });
  };

  const handleReject = async (id: string) => {
    await api.updateRequestStatus(id, 'rejected');
    setReceived(received.map(r => r._id === id ? { ...r, status: 'rejected' } : r));
    toast({ title: 'Request rejected' });
  };

  if (loading) return <div className="flex min-h-[50vh] items-center justify-center"><Loader2 className="h-6 w-6 animate-spin text-primary" /></div>;

  return (
    <div className="container mx-auto max-w-3xl px-4 py-8">
      <h1 className="font-display text-3xl font-bold text-foreground">Exchange Requests</h1>
      <p className="mt-1 text-muted-foreground">Manage your skill exchange requests</p>

      <Tabs defaultValue="received" className="mt-6">
        <TabsList>
          <TabsTrigger value="received">Received ({received.length})</TabsTrigger>
          <TabsTrigger value="sent">Sent ({sent.length})</TabsTrigger>
        </TabsList>
        <TabsContent value="received" className="mt-4 space-y-4">
          {received.length === 0 ? (
            <p className="text-center text-muted-foreground py-8">No received requests yet.</p>
          ) : (
            received.map(r => (
              <RequestCard
                key={r._id}
                request={r}
                type="received"
                onAccept={() => handleAccept(r._id)}
                onReject={() => handleReject(r._id)}
              />
            ))
          )}
        </TabsContent>
        <TabsContent value="sent" className="mt-4 space-y-4">
          {sent.length === 0 ? (
            <p className="text-center text-muted-foreground py-8">No sent requests yet.</p>
          ) : (
            sent.map(r => <RequestCard key={r._id} request={r} type="sent" />)
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default RequestsPage;
