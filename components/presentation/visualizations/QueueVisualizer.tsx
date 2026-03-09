import { Task } from '@/hooks/useEventLoopSimulator';

interface QueueVisualizerProps {
  label: string;
  tasks: Task[];
  color: string;
  isActive?: boolean;
}

export default function QueueVisualizer({
  label,
  tasks,
  color,
  isActive,
}: QueueVisualizerProps) {
  const isColorPrimary = color === 'primary';
  
  return (
    <div className={`space-y-2 p-4 rounded-lg border transition-all ${
      isActive 
        ? isColorPrimary
          ? 'border-primary/50 bg-primary/10'
          : 'border-accent/50 bg-accent/10'
        : 'border-border bg-card/30'
    }`}>
      <p className="text-sm font-semibold text-muted-foreground">{label}</p>
      <div className="min-h-20 space-y-1">
        {tasks.length === 0 ? (
          <p className="text-xs text-muted-foreground italic">Empty</p>
        ) : (
          tasks.map((task, idx) => (
            <div
              key={task.id}
              className={`p-2 rounded text-xs font-mono border transition-all ${
                idx === 0 
                  ? isColorPrimary
                    ? 'bg-primary/40 border-primary/50'
                    : 'bg-accent/40 border-accent/50'
                  : 'bg-secondary/40 border-border'
              }`}
            >
              {task.name}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
