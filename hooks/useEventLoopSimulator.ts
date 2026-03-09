import { useState, useCallback } from 'react';

export interface Task {
  id: string;
  name: string;
  type: 'sync' | 'macro' | 'micro';
}

export interface SimulatorState {
  callStack: Task[];
  macroQueue: Task[];
  microQueue: Task[];
  executed: Task[];
  currentStep: string;
}

export function useEventLoopSimulator() {
  const [state, setState] = useState<SimulatorState>({
    callStack: [],
    macroQueue: [],
    microQueue: [],
    executed: [],
    currentStep: 'ready',
  });

  const [taskIdCounter, setTaskIdCounter] = useState(0);

  const addTask = useCallback((type: 'sync' | 'macro' | 'micro', name?: string) => {
    const taskName = name || `${type.charAt(0).toUpperCase() + type.slice(1)} Task ${taskIdCounter + 1}`;
    const newTask: Task = {
      id: `task-${taskIdCounter}`,
      name: taskName,
      type,
    };

    setState((prev) => {
      if (type === 'sync') {
        return {
          ...prev,
          callStack: [...prev.callStack, newTask],
          currentStep: `Added ${taskName} to call stack`,
        };
      } else if (type === 'macro') {
        return {
          ...prev,
          macroQueue: [...prev.macroQueue, newTask],
          currentStep: `Added ${taskName} to macro queue`,
        };
      } else {
        return {
          ...prev,
          microQueue: [...prev.microQueue, newTask],
          currentStep: `Added ${taskName} to micro queue`,
        };
      }
    });

    setTaskIdCounter((prev) => prev + 1);
  }, [taskIdCounter]);

  const runStep = useCallback(() => {
    setState((prev) => {
      // If there are microtasks, execute one
      if (prev.microQueue.length > 0) {
        const task = prev.microQueue[0];
        return {
          ...prev,
          microQueue: prev.microQueue.slice(1),
          executed: [...prev.executed, task],
          currentStep: `Executed microtask: ${task.name}`,
        };
      }

      // If call stack is empty and there's a macrotask, execute it
      if (prev.callStack.length === 0 && prev.macroQueue.length > 0) {
        const task = prev.macroQueue[0];
        return {
          ...prev,
          macroQueue: prev.macroQueue.slice(1),
          executed: [...prev.executed, task],
          currentStep: `Executed macrotask: ${task.name}`,
        };
      }

      // If there are tasks in call stack, execute one
      if (prev.callStack.length > 0) {
        const task = prev.callStack[0];
        return {
          ...prev,
          callStack: prev.callStack.slice(1),
          executed: [...prev.executed, task],
          currentStep: `Executed sync task: ${task.name}`,
        };
      }

      return {
        ...prev,
        currentStep: 'All tasks completed!',
      };
    });
  }, []);

  const reset = useCallback(() => {
    setState({
      callStack: [],
      macroQueue: [],
      microQueue: [],
      executed: [],
      currentStep: 'ready',
    });
    setTaskIdCounter(0);
  }, []);

  return {
    state,
    addTask,
    runStep,
    reset,
  };
}
