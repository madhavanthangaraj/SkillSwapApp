import { Review } from '@/types';
import { Star, User } from 'lucide-react';

interface ReviewCardProps {
  review: Review;
}

const ReviewCard = ({ review }: ReviewCardProps) => {
  return (
    <div className="rounded-xl border border-border bg-card p-5 shadow-card">
      <div className="flex items-start gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10">
          <User className="h-5 w-5 text-primary" />
        </div>
        <div className="flex-1">
          <h4 className="font-display font-semibold text-foreground">{review.reviewer.name}</h4>
          <div className="mt-1 flex items-center gap-0.5">
            {[1, 2, 3, 4, 5].map(star => (
              <Star
                key={star}
                className={`h-4 w-4 ${star <= review.rating ? 'fill-accent text-accent' : 'text-muted'}`}
              />
            ))}
            <span className="ml-2 text-sm text-muted-foreground">{review.rating}/5</span>
          </div>
          <p className="mt-2 text-sm text-foreground/80">{review.comment}</p>
          <p className="mt-2 text-xs text-muted-foreground">
            {new Date(review.createdAt).toLocaleDateString()}
          </p>
        </div>
      </div>
    </div>
  );
};

export default ReviewCard;
