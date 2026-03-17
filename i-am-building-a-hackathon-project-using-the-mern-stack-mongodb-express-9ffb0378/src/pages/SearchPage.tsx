import { useState, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import { api } from '@/services/api';
import { MatchedUser } from '@/types';
import UserCard from '@/components/UserCard';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Search, Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const SearchPage = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [matches, setMatches] = useState<MatchedUser[]>([]);
  const [filtered, setFiltered] = useState<MatchedUser[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [selectedUser, setSelectedUser] = useState<MatchedUser | null>(null);
  const [requestForm, setRequestForm] = useState({ offeredSkill: '', requestedSkill: '', message: '' });

  useEffect(() => {
    if (user) {
      api.getMatches(user._id).then(m => {
        setMatches(m);
        setFiltered(m);
        setLoading(false);
      });
    }
  }, [user]);

  useEffect(() => {
    if (!search.trim()) {
      setFiltered(matches);
    } else {
      const q = search.toLowerCase();
      setFiltered(matches.filter(m =>
        m.name.toLowerCase().includes(q) ||
        m.matchingTeachSkills.some(s => s.toLowerCase().includes(q)) ||
        m.matchingLearnSkills.some(s => s.toLowerCase().includes(q))
      ));
    }
  }, [search, matches]);

  const handleSendRequest = async () => {
    if (!user || !selectedUser || !requestForm.offeredSkill || !requestForm.requestedSkill) return;
    try {
      await api.sendRequest({
        toUserId: selectedUser._id,
        offeredSkill: requestForm.offeredSkill,
        requestedSkill: requestForm.requestedSkill,
        message: requestForm.message,
      }, user);
      toast({ title: 'Request sent!', description: `Exchange request sent to ${selectedUser.name}` });
      setSelectedUser(null);
      setRequestForm({ offeredSkill: '', requestedSkill: '', message: '' });
    } catch {
      toast({ title: 'Error', variant: 'destructive' });
    }
  };

  return (
    <div className="container mx-auto max-w-3xl px-4 py-8">
      <h1 className="font-display text-3xl font-bold text-foreground">Find Skill Matches</h1>
      <p className="mt-1 text-muted-foreground">Discover users whose skills match yours</p>

      <div className="relative mt-6">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          className="pl-10"
          placeholder="Search by name or skill..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
      </div>

      {loading ? (
        <div className="mt-12 flex justify-center"><Loader2 className="h-6 w-6 animate-spin text-primary" /></div>
      ) : filtered.length === 0 ? (
        <div className="mt-12 text-center">
          <p className="text-muted-foreground">No matches found. Try adding more skills to your profile!</p>
        </div>
      ) : (
        <div className="mt-6 space-y-4">
          {filtered.map(m => (
            <UserCard key={m._id} user={m} onSendRequest={() => setSelectedUser(m)} />
          ))}
        </div>
      )}

      {/* Send Request Dialog */}
      <Dialog open={!!selectedUser} onOpenChange={() => setSelectedUser(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="font-display">Send Exchange Request to {selectedUser?.name}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Skill you'll teach</Label>
              <Select value={requestForm.offeredSkill} onValueChange={v => setRequestForm({ ...requestForm, offeredSkill: v })}>
                <SelectTrigger><SelectValue placeholder="Select skill" /></SelectTrigger>
                <SelectContent>
                  {user?.teachSkills.map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Skill you want to learn</Label>
              <Select value={requestForm.requestedSkill} onValueChange={v => setRequestForm({ ...requestForm, requestedSkill: v })}>
                <SelectTrigger><SelectValue placeholder="Select skill" /></SelectTrigger>
                <SelectContent>
                  {selectedUser?.matchingTeachSkills.map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Message (optional)</Label>
              <Textarea
                value={requestForm.message}
                onChange={e => setRequestForm({ ...requestForm, message: e.target.value })}
                placeholder="Say hello..."
              />
            </div>
            <Button onClick={handleSendRequest} className="w-full">Send Request</Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default SearchPage;
