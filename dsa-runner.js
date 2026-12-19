'use strict';

// Serialized into a module worker so running code cannot block the study page.
function dsaPythonWorker() {
  const runtimeUrl = 'https://cdn.jsdelivr.net/pyodide/v0.28.3/full/pyodide.mjs';
  const runtime = import(runtimeUrl).then(({loadPyodide}) => loadPyodide());
  const prelude = `from __future__ import annotations
from collections import Counter, defaultdict, deque
from typing import List, Optional
import heapq, math, sys

class ListNode:
    def __init__(self, val=0, next=None):
        self.val = self.data = val
        self.next = next

class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = self.data = val
        self.left, self.right = left, right

class Node:
    def __init__(self, val=0, neighbors=None):
        self.val = self.data = val
        self.neighbors = neighbors if neighbors is not None else []
        self.next = self.prev = self.random = self.child = self.left = self.right = None
`;

  self.onmessage = async ({data}) => {
    try {
      const python = await runtime;
      self.postMessage({type: 'running'});

      let output = '';
      const append = line => {
        if (output.length < 12000) output += line.slice(0, 12000 - output.length) + '\n';
      };
      python.setStdout({batched: append});
      python.setStderr({batched: append});

      const results = [];
      const cases = data.cases.length ? data.cases : [{label: 'Code execution', code: ''}];
      for (const item of cases) {
        const globals = python.toPy({});
        try {
          python.runPython(prelude + '\n' + data.solution, {globals, filename: 'solution.py'});
          if (item.code) python.runPython(item.code, {globals, filename: 'test.py'});
          results.push({label: item.label, passed: true});
        } catch (error) {
          results.push({label: item.label, passed: false, message: String(error.message).slice(-2500)});
        } finally {
          globals.destroy();
        }
      }
      self.postMessage({type: 'result', results, output});
    } catch {
      self.postMessage({type: 'error', message: 'Python could not load. Check your connection and try Run again.'});
    }
  };
}

let dsaWorker;
let dsaTimer;
let dsaPending;

function stopDsaRun(message) {
  clearTimeout(dsaTimer);
  dsaWorker?.terminate();
  dsaWorker = undefined;
  const pending = dsaPending;
  dsaPending = undefined;
  if (pending && message) pending.finish(message);
}

function runDsaPython(solution, cases, setStatus, finish) {
  if (dsaPending) stopDsaRun('Run stopped.');
  try {
    if (!dsaWorker) {
      const url = URL.createObjectURL(new Blob([`(${dsaPythonWorker.toString()})();`], {type: 'text/javascript'}));
      try {
        dsaWorker = new Worker(url, {type: 'module'});
      } finally {
        URL.revokeObjectURL(url);
      }
      dsaWorker.onmessage = ({data}) => {
        if (!dsaPending) return;
        clearTimeout(dsaTimer);
        if (data.type === 'running') {
          dsaPending.setStatus('Running Python…');
          dsaTimer = setTimeout(() => stopDsaRun('Time limit exceeded.'), 6000);
          return;
        }
        if (data.type === 'error') {
          stopDsaRun(data.message);
          return;
        }
        if (data.type === 'result') {
          const callback = dsaPending.finish;
          dsaPending = undefined;
          callback(data);
        }
      };
      dsaWorker.onerror = () => stopDsaRun('The Python worker could not start. Try opening the site through a local web server.');
    }
    dsaPending = {setStatus, finish};
    setStatus('Loading Python runtime…');
    dsaTimer = setTimeout(() => stopDsaRun('Python did not load in time. Check your connection and try again.'), 40000);
    dsaWorker.postMessage({solution, cases});
  } catch {
    stopDsaRun();
    finish('This browser could not open the Python worker.');
  }
}
