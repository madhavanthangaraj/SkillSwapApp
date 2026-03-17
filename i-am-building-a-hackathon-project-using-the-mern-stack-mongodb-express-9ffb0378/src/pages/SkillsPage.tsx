import { useState, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import { api } from '@/services/api';
import { Skill } from '@/types';
import SkillCard from '@/components/SkillCard';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Plus, Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const SkillsPage = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [skills, setSkills] = useState<Skill[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name: '', type: 'teach' as 'teach' | 'learn', level: 'beginner' as string, description: '' });

  useEffect(() => {
    if (user) {
      api.getSkills(user._id).then(s => { setSkills(s); setLoading(false); });
    }
  }, [user]);

  const handleAdd = async () => {
    if (!user || !form.name.trim()) return;
    try {
      const newSkill = await api.addSkill({ ...form, user: user._id } as any);
      setSkills([...skills, newSkill]);
      setForm({ name: '', type: 'teach', level: 'beginner', description: '' });
      setShowForm(false);
      toast({ title: 'Skill added!' });
    } catch {
      toast({ title: 'Error', variant: 'destructive' });
    }
  };

  const handleDelete = async (id: string) => {
    await api.deleteSkill(id);
    setSkills(skills.filter(s => s._id !== id));
    toast({ title: 'Skill removed' });
  };

  const teachSkills = skills.filter(s => s.type === 'teach');
  const learnSkills = skills.filter(s => s.type === 'learn');

  return (
    <div className="container mx-auto max-w-3xl px-4 py-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-3xl font-bold text-foreground">My Skills</h1>
          <p className="mt-1 text-muted-foreground">Manage skills you teach and want to learn</p>
        </div>
        <Button onClick={() => setShowForm(!showForm)}>
          <Plus className="mr-1 h-4 w-4" /> Add Skill
        </Button>
      </div>

      {/* Add skill form */}
      {showForm && (
        <div className="mt-6 space-y-4 rounded-xl border border-border bg-card p-6 shadow-card animate-fade-in">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label>Skill Name</Label>
              <Input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="e.g., React" />
            </div>
            <div className="space-y-2">
              <Label>Type</Label>
              <Select value={form.type} onValueChange={v => setForm({ ...form, type: v as any })}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="teach">I can teach this</SelectItem>
                  <SelectItem value="learn">I want to learn this</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="space-y-2">
            <Label>Level</Label>
            <Select value={form.level} onValueChange={v => setForm({ ...form, level: v })}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="beginner">Beginner</SelectItem>
                <SelectItem value="intermediate">Intermediate</SelectItem>
                <SelectItem value="advanced">Advanced</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label>Description</Label>
            <Textarea value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} placeholder="Brief description..." />
          </div>
          <div className="flex gap-2">
            <Button onClick={handleAdd}>Save Skill</Button>
            <Button variant="outline" onClick={() => setShowForm(false)}>Cancel</Button>
          </div>
        </div>
      )}

      {loading ? (
        <div className="mt-12 flex justify-center"><Loader2 className="h-6 w-6 animate-spin text-primary" /></div>
      ) : (
        <div className="mt-8 space-y-8">
          <div>
            <h2 className="mb-3 font-display text-lg font-semibold text-foreground">Skills I Teach ({teachSkills.length})</h2>
            {teachSkills.length === 0 ? (
              <p className="text-sm text-muted-foreground">No teaching skills added yet.</p>
            ) : (
              <div className="space-y-2">
                {teachSkills.map(s => <SkillCard key={s._id} {...s} onDelete={() => handleDelete(s._id)} />)}
              </div>
            )}
          </div>
          <div>
            <h2 className="mb-3 font-display text-lg font-semibold text-foreground">Skills I Want to Learn ({learnSkills.length})</h2>
            {learnSkills.length === 0 ? (
              <p className="text-sm text-muted-foreground">No learning skills added yet.</p>
            ) : (
              <div className="space-y-2">
                {learnSkills.map(s => <SkillCard key={s._id} {...s} onDelete={() => handleDelete(s._id)} />)}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default SkillsPage;
