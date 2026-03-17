import { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { api } from '@/services/api';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { Save, Loader2, User, X } from 'lucide-react';

const ProfilePage = () => {
  const { user, updateUser } = useAuth();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: user?.name || '',
    bio: user?.bio || '',
    availability: user?.availability || '',
    location: user?.location || '',
    profileImage: user?.profileImage || '',
  });
  const [teachInput, setTeachInput] = useState('');
  const [learnInput, setLearnInput] = useState('');
  const [teachSkills, setTeachSkills] = useState<string[]>(user?.teachSkills || []);
  const [learnSkills, setLearnSkills] = useState<string[]>(user?.learnSkills || []);

  const addSkill = (type: 'teach' | 'learn') => {
    const value = type === 'teach' ? teachInput.trim() : learnInput.trim();
    if (!value) return;
    if (type === 'teach' && !teachSkills.includes(value)) {
      setTeachSkills([...teachSkills, value]);
      setTeachInput('');
    } else if (type === 'learn' && !learnSkills.includes(value)) {
      setLearnSkills([...learnSkills, value]);
      setLearnInput('');
    }
  };

  const handleSave = async () => {
    if (!user) return;
    setLoading(true);
    try {
      const updated = await api.updateProfile(user._id, { ...form, teachSkills, learnSkills } as any);
      if (updated) updateUser(updated);
      toast({ title: 'Profile updated!' });
    } catch {
      toast({ title: 'Error', description: 'Failed to update', variant: 'destructive' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto max-w-2xl px-4 py-8">
      <h1 className="font-display text-3xl font-bold text-foreground">My Profile</h1>
      <p className="mt-1 text-muted-foreground">Manage your profile and skills</p>

      <div className="mt-8 space-y-6 rounded-xl border border-border bg-card p-6 shadow-card">
        {/* Avatar */}
        <div className="flex items-center gap-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
            <User className="h-8 w-8 text-primary" />
          </div>
          <div>
            <p className="font-display font-semibold text-foreground">{user?.name}</p>
            <p className="text-sm text-muted-foreground">{user?.email}</p>
          </div>
        </div>

        <div className="space-y-2">
          <Label>Name</Label>
          <Input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
        </div>
        <div className="space-y-2">
          <Label>Bio</Label>
          <Textarea value={form.bio} onChange={e => setForm({ ...form, bio: e.target.value })} placeholder="Tell others about yourself..." />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label>Availability</Label>
            <Input value={form.availability} onChange={e => setForm({ ...form, availability: e.target.value })} placeholder="e.g., Weekday evenings" />
          </div>
          <div className="space-y-2">
            <Label>Location / Mode</Label>
            <Input value={form.location} onChange={e => setForm({ ...form, location: e.target.value })} placeholder="e.g., Online, NYC" />
          </div>
        </div>

        {/* Teach Skills */}
        <div className="space-y-2">
          <Label>Skills I Can Teach</Label>
          <div className="flex gap-2">
            <Input
              value={teachInput}
              onChange={e => setTeachInput(e.target.value)}
              placeholder="e.g., React, Piano"
              onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), addSkill('teach'))}
            />
            <Button type="button" variant="secondary" onClick={() => addSkill('teach')}>Add</Button>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {teachSkills.map(s => (
              <Badge key={s} className="gap-1">
                {s}
                <X className="h-3 w-3 cursor-pointer" onClick={() => setTeachSkills(teachSkills.filter(sk => sk !== s))} />
              </Badge>
            ))}
          </div>
        </div>

        {/* Learn Skills */}
        <div className="space-y-2">
          <Label>Skills I Want to Learn</Label>
          <div className="flex gap-2">
            <Input
              value={learnInput}
              onChange={e => setLearnInput(e.target.value)}
              placeholder="e.g., Guitar, Python"
              onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), addSkill('learn'))}
            />
            <Button type="button" variant="secondary" onClick={() => addSkill('learn')}>Add</Button>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {learnSkills.map(s => (
              <Badge key={s} variant="secondary" className="gap-1">
                {s}
                <X className="h-3 w-3 cursor-pointer" onClick={() => setLearnSkills(learnSkills.filter(sk => sk !== s))} />
              </Badge>
            ))}
          </div>
        </div>

        <Button onClick={handleSave} disabled={loading} className="w-full">
          {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Save className="mr-2 h-4 w-4" />}
          Save Profile
        </Button>
      </div>
    </div>
  );
};

export default ProfilePage;
