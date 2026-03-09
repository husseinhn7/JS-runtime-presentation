'use client';

import { useState, useCallback } from 'react';

export interface ExecutionEvent {
  id: string;
  type: 'sync' | 'microtask' | 'macrotask' | 'console';
  description: string;
  value?: string;
  order: number;
}

export interface RuntimeState {
  callStack: string[];
  webApis: string[];
  microtaskQueue: ExecutionEvent[];
  taskQueue: ExecutionEvent[];
  consoleOutput: string[];
  executed: ExecutionEvent[];
  currentPhase: 'sync' | 'microtask' | 'macrotask' | 'complete';
  isRunning: boolean;
  stepCount: number;
}

const parseCode = (code: string): ExecutionEvent[] => {
  const events: ExecutionEvent[] = [];
  let order = 0;

  // console.log patterns - match variations
  const consoleRegex = /console\.log\(['"`]([^'"`]+)['"`]\)/g;
  let match;
  while ((match = consoleRegex.exec(code)) !== null) {
    events.push({
      id: `console-${order}`,
      type: 'console',
      description: `console.log('${match[1]}')`,
      value: match[1],
      order: order++,
    });
  }

  // Promise.then() patterns - microtasks
  const promiseRegex = /Promise\.resolve\(\)\.then\(\s*\(\)\s*=>\s*\{([^}]+)\}\)/g;
  while ((match = promiseRegex.exec(code)) !== null) {
    const content = match[1];
    // Check for console.log inside promise
    const innerConsole = content.match(/console\.log\(['"`]([^'"`]+)['"`]\)/);
    if (innerConsole) {
      events.push({
        id: `promise-${order}`,
        type: 'microtask',
        description: `Promise.then(() => { console.log('${innerConsole[1]}') })`,
        value: innerConsole[1],
        order: order++,
      });
    }
  }

  // setTimeout patterns - macrotasks
  const setTimeoutRegex = /setTimeout\(\s*\(\)\s*=>\s*\{([^}]+)\}\s*,\s*(\d+)\s*\)/g;
  while ((match = setTimeoutRegex.exec(code)) !== null) {
    const content = match[1];
    const delay = match[2];
    const innerConsole = content.match(/console\.log\(['"`]([^'"`]+)['"`]\)/);
    if (innerConsole) {
      events.push({
        id: `timeout-${order}`,
        type: 'macrotask',
        description: `setTimeout(() => { console.log('${innerConsole[1]}') }, ${delay})`,
        value: innerConsole[1],
        order: order++,
      });
    }
  }

  // Function call patterns for labels
  const funcRegex = /([a-zA-Z_]\w*)\(\)/g;
  while ((match = funcRegex.exec(code)) !== null) {
    const funcName = match[1];
    if (!funcName.includes('console') && !funcName.includes('Promise') && !funcName.includes('setTimeout')) {
      events.push({
        id: `call-${order}`,
        type: 'sync',
        description: `${funcName}()`,
        order: order++,
      });
    }
  }

  return events;
};

export const useRuntimeSimulator = (code: string = '') => {
  const [state, setState] = useState<RuntimeState>({
    callStack: [],
    webApis: [],
    microtaskQueue: [],
    taskQueue: [],
    consoleOutput: [],
    executed: [],
    currentPhase: 'sync',
    isRunning: false,
    stepCount: 0,
  });

  const initialize = useCallback(() => {
    const events = parseCode(code);

    // Separate events by type
    const syncEvents = events.filter(e => e.type === 'sync' || e.type === 'console');
    const microtasks = events.filter(e => e.type === 'microtask');
    const macrotasks = events.filter(e => e.type === 'macrotask');

    setState({
      callStack: syncEvents.map(e => e.description),
      webApis: [],
      microtaskQueue: microtasks,
      taskQueue: macrotasks,
      consoleOutput: syncEvents.filter(e => e.type === 'console').map(e => e.value || ''),
      executed: [],
      currentPhase: 'sync',
      isRunning: false,
      stepCount: 0,
    });
  }, [code]);

  const runStep = useCallback(() => {
    setState(prev => {
      const newState = { ...prev };

      if (prev.currentPhase === 'sync') {
        // Execute sync code
        if (prev.callStack.length > 0) {
          const [first, ...rest] = prev.callStack;
          newState.callStack = rest;
          newState.executed = [
            ...prev.executed,
            {
              id: `executed-${prev.stepCount}`,
              type: 'sync',
              description: first,
              order: prev.stepCount,
            },
          ];
          newState.stepCount = prev.stepCount + 1;
        } else {
          newState.currentPhase = 'microtask';
        }
      } else if (prev.currentPhase === 'microtask') {
        // Execute microtasks
        if (prev.microtaskQueue.length > 0) {
          const [first, ...rest] = prev.microtaskQueue;
          newState.microtaskQueue = rest;
          newState.executed = [...prev.executed, first];
          newState.stepCount = prev.stepCount + 1;
        } else {
          newState.currentPhase = 'macrotask';
        }
      } else if (prev.currentPhase === 'macrotask') {
        // Execute macrotasks
        if (prev.taskQueue.length > 0) {
          const [first, ...rest] = prev.taskQueue;
          newState.taskQueue = rest;
          newState.executed = [...prev.executed, first];
          newState.stepCount = prev.stepCount + 1;
        } else {
          newState.currentPhase = 'complete';
        }
      }

      return newState;
    });
  }, []);

  const runAll = useCallback(() => {
    setState(prev => {
      let newState = { ...prev };
      let phase = prev.currentPhase;

      // Execute all sync
      if (phase === 'sync') {
        newState.executed = [...prev.executed, ...prev.callStack.map((desc, idx) => ({
          id: `sync-${idx}`,
          type: 'sync' as const,
          description: desc,
          order: prev.stepCount + idx,
        }))];
        newState.callStack = [];
        phase = 'microtask';
      }

      // Execute all microtasks
      if (phase === 'microtask') {
        newState.executed = [...newState.executed, ...prev.microtaskQueue];
        newState.microtaskQueue = [];
        phase = 'macrotask';
      }

      // Execute all macrotasks
      if (phase === 'macrotask') {
        newState.executed = [...newState.executed, ...prev.taskQueue];
        newState.taskQueue = [];
        phase = 'complete';
      }

      newState.currentPhase = phase;
      newState.stepCount = newState.executed.length;

      return newState;
    });
  }, []);

  const reset = useCallback(() => {
    initialize();
  }, [initialize]);

  return {
    state,
    initialize,
    runStep,
    runAll,
    reset,
  };
};
