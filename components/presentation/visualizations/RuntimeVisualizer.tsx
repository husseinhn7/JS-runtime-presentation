'use client';

import { RuntimeState } from '@/hooks/useRuntimeSimulator';
import { Play, SkipForward, RotateCcw, Zap } from 'lucide-react';

interface RuntimeVisualizerProps {
  state: RuntimeState;
  onStep: () => void;
  onRunAll: () => void;
  onReset: () => void;
  code: string;
}

export default function RuntimeVisualizer({
  state,
  onStep,
  onRunAll,
  onReset,
  code,
}: RuntimeVisualizerProps) {
  const canStep =
    state.callStack.length > 0 ||
    state.microtaskQueue.length > 0 ||
    state.taskQueue.length > 0;

  return (
    <div className="w-full space-y-6">
      {/* Code Display */}
      <div className="bg-secondary/30 border border-primary/40 rounded-lg p-4">
        <p className="text-xs text-muted-foreground mb-2 font-semibold">CODE</p>
        <pre className="text-xs font-mono text-foreground/80 overflow-x-auto whitespace-pre-wrap break-words line-clamp-4">
          {code}
        </pre>
      </div>

      {/* Visualizer Grid - 2x2 with console taking full width */}
      <div className="grid grid-cols-2 gap-4">
        {/* Call Stack */}
        <div className="space-y-2">
          <p className="text-sm font-semibold text-primary">Call Stack</p>
          <div className="bg-card/50 border border-primary/40 rounded-lg p-4 min-h-24 space-y-1">
            {state.callStack.length === 0 ? (
              <p className="text-xs text-muted-foreground italic">Empty</p>
            ) : (
              state.callStack.map((item, idx) => (
                <div
                  key={idx}
                  className="bg-primary/20 border border-primary/50 px-2 py-1 rounded text-xs font-mono text-primary animate-slide-up"
                >
                  {item}
                </div>
              ))
            )}
          </div>
        </div>

        {/* Queues */}
        <div className="space-y-2">
          <p className="text-sm font-semibold text-accent">Task Queues</p>
          <div className="bg-card/50 border border-accent/40 rounded-lg p-4 min-h-24 space-y-2">
            {state.microtaskQueue.length > 0 && (
              <div>
                <p className="text-xs text-muted-foreground font-semibold mb-1">Microtask</p>
                {state.microtaskQueue.map((task) => (
                  <div
                    key={task.id}
                    className="bg-accent/20 border border-accent/50 px-2 py-1 rounded text-xs font-mono text-accent animate-slide-up"
                  >
                    {task.description}
                  </div>
                ))}
              </div>
            )}
            {state.taskQueue.length > 0 && (
              <div>
                <p className="text-xs text-muted-foreground font-semibold mb-1">Macrotask</p>
                {state.taskQueue.map((task) => (
                  <div
                    key={task.id}
                    className="bg-primary/20 border border-primary/50 px-2 py-1 rounded text-xs font-mono text-primary animate-slide-up"
                  >
                    {task.description}
                  </div>
                ))}
              </div>
            )}
            {state.microtaskQueue.length === 0 && state.taskQueue.length === 0 && (
              <p className="text-xs text-muted-foreground italic">Empty</p>
            )}
          </div>
        </div>
      </div>

      {/* Execution Order */}
      <div className="space-y-2">
        <p className="text-sm font-semibold text-foreground">Execution Order</p>
        <div className="bg-card/50 border border-border rounded-lg p-4 min-h-20 max-h-32 overflow-y-auto">
          {state.executed.length === 0 ? (
            <p className="text-xs text-muted-foreground italic">Waiting to execute...</p>
          ) : (
            <div className="space-y-1">
              {state.executed.map((item, idx) => (
                <div
                  key={item.id}
                  className="flex items-center gap-2 animate-slide-up"
                >
                  <span className="text-xs font-bold text-accent min-w-fit">{idx + 1}.</span>
                  <span className="text-xs font-mono text-foreground/80 break-words">
                    {item.description}
                  </span>
                  <span
                    className={`text-xs font-semibold min-w-fit px-2 py-0.5 rounded ${
                      item.type === 'sync'
                        ? 'bg-primary/20 text-primary'
                        : item.type === 'microtask'
                          ? 'bg-accent/20 text-accent'
                          : 'bg-primary/20 text-primary'
                    }`}
                  >
                    {item.type}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Console Output */}
      {state.consoleOutput.length > 0 && (
        <div className="space-y-2">
          <p className="text-sm font-semibold text-foreground">Console Output</p>
          <div className="bg-secondary/20 border border-border rounded-lg p-4 font-mono text-xs space-y-1">
            {state.consoleOutput.map((output, idx) => (
              <div key={idx} className="text-primary">
                {output}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Controls */}
      <div className="flex flex-wrap gap-2 pt-4">
        <button
          onClick={onStep}
          disabled={!canStep}
          className="flex items-center gap-2 px-4 py-2 bg-primary/20 border border-primary/50 hover:bg-primary/30 disabled:opacity-50 disabled:cursor-not-allowed rounded-lg text-sm text-primary font-medium transition-colors"
        >
          <Play size={16} /> Step
        </button>
        <button
          onClick={onRunAll}
          disabled={!canStep}
          className="flex items-center gap-2 px-4 py-2 bg-accent/20 border border-accent/50 hover:bg-accent/30 disabled:opacity-50 disabled:cursor-not-allowed rounded-lg text-sm text-accent font-medium transition-colors"
        >
          <Zap size={16} /> Run All
        </button>
        <button
          onClick={onReset}
          className="flex items-center gap-2 px-4 py-2 bg-muted/20 border border-muted-foreground/30 hover:bg-muted/30 rounded-lg text-sm text-muted-foreground font-medium transition-colors"
        >
          <RotateCcw size={16} /> Reset
        </button>
        <div className="ml-auto text-sm text-muted-foreground flex items-center gap-2">
          <span className="font-mono">
            Phase: <span className="text-foreground font-semibold capitalize">{state.currentPhase}</span>
          </span>
        </div>
      </div>
    </div>
  );
}
