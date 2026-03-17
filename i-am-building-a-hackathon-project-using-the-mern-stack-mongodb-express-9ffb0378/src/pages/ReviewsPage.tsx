import { useState, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import { api } from '@/services/api';
import { Review } from '@/types';
import ReviewCard from '@/components/ReviewCard';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Star, Plus, Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const ReviewsPage = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');

  useEffect(() => {
    if (user) {
      api.getReviews(user._id).then(r => { setReviews(r); setLoading(false); });
    }
  }, [user]);

  const handleAdd = async () => {
    if (!user) return;
    try {
      const newReview = await api.addReview({
        revieweeId: '2', // Demo: reviewing another user
        sessionId: 'ses1',
        rating,
        comment,
      }, user);
      setReviews([...reviews, newReview]);
      setShowForm(false);
      setComment('');
      setRating(5);
      toast({ title: 'Review added!' });
    } catch {
      toast({ title: 'Error', variant: 'destructive' });
    }
  };

  if (loading) return <div className="flex min-h-[50vh] items-center justify-center"><Loader2 className="h-6 w-6 animate-spin text-primary" /></div>;

  return (
    <div className="container mx-auto max-w-3xl px-4 py-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-3xl font-bold text-foreground">Reviews</h1>
          <p className="mt-1 text-muted-foreground">Reviews from your skill exchanges</p>
        </div>
        <Button onClick={() => setShowForm(true)}>
          <Plus className="mr-1 h-4 w-4" /> Add Review
        </Button>
      </div>

      <div className="mt-6 space-y-4">
        {reviews.length === 0 ? (
          <p className="py-12 text-center text-muted-foreground">No reviews yet.</p>
        ) : (
          reviews.map(r => <ReviewCard key={r._id} review={r} />)
        )}
      </div>

      <Dialog open={showForm} onOpenChange={setShowForm}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="font-display">Leave a Review</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Rating</Label>
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map(s => (
                  <button key={s} onClick={() => setRating(s)}>
                    <Star className={`h-6 w-6 transition-colors ${s <= rating ? 'fill-accent text-accent' : 'text-muted'}`} />
                  </button>
                ))}
              </div>
            </div>
            <div className="space-y-2">
              <Label>Comment</Label>
              <Textarea value={comment} onChange={e => setComment(e.target.value)} placeholder="Share your experience..." />
            </div>
            <Button onClick={handleAdd} className="w-full">Submit Review</Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default ReviewsPage;
