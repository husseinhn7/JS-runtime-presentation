import { useState, useCallback } from 'react';

export interface ExecutionEvent {
  time: number;
  type: 'stack_push' | 'stack_pop' | 'queue_add' | 'queue_execute' | 'log' | 'await';
  target: string;
  details: any;
}

interface ExecutionState {
  callStack: string[];
  macroQueue: string[];
  microQueue: string[];
  executedLog: string[];
  currentEventIndex: number;
  isRunning: boolean;
}

export function useCodeExecutor(code: string) {
  const [events, setEvents] = useState<ExecutionEvent[]>([]);
  const [state, setState] = useState<ExecutionState>({
    callStack: [],
    macroQueue: [],
    microQueue: [],
    executedLog: [],
    currentEventIndex: 0,
    isRunning: false,
  });

  const parseCode = useCallback((codeString: string) => {
    const executionEvents: ExecutionEvent[] = [];
    let eventTime = 0;

    // Parse console.log
    const logRegex = /console\.log\(['"`]([^'"`]+)['"`]\)/g;
    let match;
    while ((match = logRegex.exec(codeString)) !== null) {
      executionEvents.push({
        time: eventTime++,
        type: 'log',
        target: 'console',
        details: { message: match[1] },
      });
    }

    // Parse setTimeout
    const setTimeoutRegex = /setTimeout\s*\(\s*\(\s*\)\s*=>\s*\{?\s*console\.log\(['"`]([^'"`]+)['"`]\)\s*\}?\s*,\s*0?\s*\)/g;
    while ((match = setTimeoutRegex.exec(codeString)) !== null) {
      executionEvents.push({
        time: eventTime++,
        type: 'queue_add',
        target: 'macro',
        details: { name: `setTimeout(${match[1]})` },
      });
    }

    // Parse Promise.then
    const promiseRegex = /Promise\.resolve\(\)\.then\s*\(\s*\(\s*\)\s*=>\s*\{?\s*console\.log\(['"`]([^'"`]+)['"`]\)\s*\}?\s*\)/g;
    while ((match = promiseRegex.exec(codeString)) !== null) {
      executionEvents.push({
        time: eventTime++,
        type: 'queue_add',
        target: 'micro',
        details: { name: `Promise.then(${match[1]})` },
      });
    }

    // If no events found, return empty
    if (executionEvents.length === 0) {
      return [
        {
          time: 0,
          type: 'log' as const,
          target: 'console',
          details: { message: 'No executable code found' },
        },
      ];
    }

    return executionEvents;
  }, []);

  const analyzeCode = useCallback(() => {
    const parsedEvents = parseCode(code);
    setEvents(parsedEvents);
    setState({
      callStack: [],
      macroQueue: [],
      microQueue: [],
      executedLog: [],
      currentEventIndex: 0,
      isRunning: false,
    });
  }, [code, parseCode]);

  const step = useCallback(() => {
    if (state.currentEventIndex >= events.length) return;

    const event = events[state.currentEventIndex];
    const newState = { ...state };

    switch (event.type) {
      case 'log':
        newState.executedLog.push(
          `${event.details.message}`
        );
        break;
      case 'queue_add':
        if (event.target === 'macro') {
          newState.macroQueue.push(event.details.name);
        } else if (event.target === 'micro') {
          newState.microQueue.push(event.details.name);
        }
        break;
      case 'queue_execute':
        if (event.target === 'macro' && newState.macroQueue.length > 0) {
          const executed = newState.macroQueue.shift();
          newState.executedLog.push(`Executed: ${executed}`);
        } else if (event.target === 'micro' && newState.microQueue.length > 0) {
          const executed = newState.microQueue.shift();
          newState.executedLog.push(`Executed: ${executed}`);
        }
        break;
    }

    newState.currentEventIndex += 1;
    setState(newState);
  }, [events, state]);

  const autoRun = useCallback(() => {
    setState((prev) => {
      let newState = { ...prev, isRunning: true };
      while (newState.currentEventIndex < events.length) {
        const event = events[newState.currentEventIndex];

        switch (event.type) {
          case 'log':
            newState.executedLog.push(event.details.message);
            break;
          case 'queue_add':
            if (event.target === 'macro') {
              newState.macroQueue.push(event.details.name);
            } else if (event.target === 'micro') {
              newState.microQueue.push(event.details.name);
            }
            break;
          case 'queue_execute':
            if (event.target === 'macro' && newState.macroQueue.length > 0) {
              const executed = newState.macroQueue.shift();
              newState.executedLog.push(`Executed: ${executed}`);
            } else if (event.target === 'micro' && newState.microQueue.length > 0) {
              const executed = newState.microQueue.shift();
              newState.executedLog.push(`Executed: ${executed}`);
            }
            break;
        }

        newState.currentEventIndex += 1;
      }
      newState.isRunning = false;
      return newState;
    });
  }, [events]);

  const reset = useCallback(() => {
    setState({
      callStack: [],
      macroQueue: [],
      microQueue: [],
      executedLog: [],
      currentEventIndex: 0,
      isRunning: false,
    });
  }, []);

  return {
    state,
    events,
    analyzeCode,
    step,
    autoRun,
    reset,
  };
}
