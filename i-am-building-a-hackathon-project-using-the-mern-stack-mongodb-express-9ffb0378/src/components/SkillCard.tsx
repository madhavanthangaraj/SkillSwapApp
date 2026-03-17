import { Badge } from '@/components/ui/badge';

interface SkillCardProps {
  name: string;
  type: 'teach' | 'learn';
  level?: string;
  description?: string;
  onDelete?: () => void;
}

const SkillCard = ({ name, type, level, description, onDelete }: SkillCardProps) => {
  return (
    <div className="group flex items-start gap-3 rounded-lg border border-border bg-card p-4 shadow-card transition-all hover:shadow-elevated">
      <div className={`mt-0.5 h-2 w-2 shrink-0 rounded-full ${type === 'teach' ? 'bg-primary' : 'bg-accent'}`} />
      <div className="flex-1">
        <div className="flex items-center gap-2">
          <span className="font-display font-semibold text-foreground">{name}</span>
          <Badge variant={type === 'teach' ? 'default' : 'secondary'} className="text-xs">
            {type === 'teach' ? 'Teaching' : 'Learning'}
          </Badge>
          {level && (
            <Badge variant="outline" className="text-xs capitalize">
              {level}
            </Badge>
          )}
        </div>
        {description && <p className="mt-1 text-sm text-muted-foreground">{description}</p>}
      </div>
      {onDelete && (
        <button
          onClick={onDelete}
          className="text-xs text-muted-foreground opacity-0 transition-opacity hover:text-destructive group-hover:opacity-100"
        >
          Remove
        </button>
      )}
    </div>
  );
};

export default SkillCard;
