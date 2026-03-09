import { Task } from '@/hooks/useEventLoopSimulator';

interface ExecutedListProps {
  tasks: Task[];
}

export default function ExecutedList({ tasks }: ExecutedListProps) {
  return (
    <div className="space-y-2 p-4 rounded-lg border border-border bg-card/50">
      <p className="text-sm font-semibold text-muted-foreground">Execution Order</p>
      <div className="max-h-32 overflow-y-auto space-y-1">
        {tasks.length === 0 ? (
          <p className="text-xs text-muted-foreground italic">No tasks executed yet</p>
        ) : (
          <ol className="space-y-1 text-xs">
            {tasks.map((task, idx) => (
              <li key={task.id} className="flex gap-2 text-muted-foreground">
                <span className="text-accent font-semibold min-w-fit">{idx + 1}.</span>
                <span className="font-mono">
                  {task.name}
                  <span className="text-muted ml-2">
                    ({task.type})
                  </span>
                </span>
              </li>
            ))}
          </ol>
        )}
      </div>
    </div>
  );
}
