import { useState, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import { api } from '@/services/api';
import { Session } from '@/types';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Calendar, Clock, Plus, Loader2, Video, MapPin } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const statusColors: Record<string, string> = {
  scheduled: 'bg-info/10 text-info border-info/20',
  completed: 'bg-success/10 text-success border-success/20',
  pending: 'bg-warning/10 text-warning border-warning/20',
};

const SessionsPage = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [sessions, setSessions] = useState<Session[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ date: '', time: '', topic: '', notes: '', mode: 'online' as 'online' | 'offline' });

  useEffect(() => {
    if (user) {
      api.getSessions(user._id).then(s => { setSessions(s); setLoading(false); });
    }
  }, [user]);

  const handleCreate = async () => {
    if (!user || !form.date || !form.topic) return;
    try {
      const newSession = await api.createSession({
        requestId: 'r1',
        users: [user] as any,
        ...form,
      });
      setSessions([...sessions, newSession]);
      setShowForm(false);
      setForm({ date: '', time: '', topic: '', notes: '', mode: 'online' });
      toast({ title: 'Session scheduled!' });
    } catch {
      toast({ title: 'Error', variant: 'destructive' });
    }
  };

  if (loading) return <div className="flex min-h-[50vh] items-center justify-center"><Loader2 className="h-6 w-6 animate-spin text-primary" /></div>;

  return (
    <div className="container mx-auto max-w-3xl px-4 py-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-3xl font-bold text-foreground">Sessions</h1>
          <p className="mt-1 text-muted-foreground">Your scheduled learning sessions</p>
        </div>
        <Button onClick={() => setShowForm(true)}>
          <Plus className="mr-1 h-4 w-4" /> Schedule
        </Button>
      </div>

      <div className="mt-6 space-y-4">
        {sessions.length === 0 ? (
          <p className="py-12 text-center text-muted-foreground">No sessions scheduled yet.</p>
        ) : (
          sessions.map(session => (
            <div key={session._id} className="rounded-xl border border-border bg-card p-5 shadow-card">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-display font-semibold text-foreground">{session.topic}</h3>
                  <div className="mt-2 flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1"><Calendar className="h-4 w-4" />{session.date}</span>
                    <span className="flex items-center gap-1"><Clock className="h-4 w-4" />{session.time}</span>
                    <span className="flex items-center gap-1">
                      {session.mode === 'online' ? <Video className="h-4 w-4" /> : <MapPin className="h-4 w-4" />}
                      {session.mode}
                    </span>
                  </div>
                  {session.notes && <p className="mt-2 text-sm text-muted-foreground">{session.notes}</p>}
                </div>
                <Badge variant="outline" className={statusColors[session.status]}>{session.status}</Badge>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Schedule Dialog */}
      <Dialog open={showForm} onOpenChange={setShowForm}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="font-display">Schedule a Session</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2"><Label>Topic</Label><Input value={form.topic} onChange={e => setForm({ ...form, topic: e.target.value })} placeholder="e.g., React Basics" /></div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2"><Label>Date</Label><Input type="date" value={form.date} onChange={e => setForm({ ...form, date: e.target.value })} /></div>
              <div className="space-y-2"><Label>Time</Label><Input type="time" value={form.time} onChange={e => setForm({ ...form, time: e.target.value })} /></div>
            </div>
            <div className="space-y-2">
              <Label>Mode</Label>
              <Select value={form.mode} onValueChange={v => setForm({ ...form, mode: v as any })}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="online">Online</SelectItem>
                  <SelectItem value="offline">Offline</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2"><Label>Notes</Label><Textarea value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })} placeholder="Any notes..." /></div>
            <Button onClick={handleCreate} className="w-full">Schedule Session</Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default SessionsPage;
