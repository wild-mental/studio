'use client';

import { useState, useEffect, useRef } from 'react';

export type AutoSaveStatus = 'idle' | 'saving' | 'saved' | 'error';

export function useAutoSave<T>({
  value,
  onSave,
  debounceMs = 1000,
}: {
  value: T;
  onSave: (value: T) => Promise<any> | any;
  debounceMs?: number;
}) {
  const [status, setStatus] = useState<AutoSaveStatus>('idle');
  const valueRef = useRef(value);
  const isMounted = useRef(false);

  useEffect(() => {
    valueRef.current = value;
    if (isMounted.current) {
      setStatus('idle'); // unsaved changes
    }
  }, [value]);

  useEffect(() => {
    isMounted.current = true;
    return () => { isMounted.current = false; };
  }, []);

  useEffect(() => {
    if (status !== 'idle') return;

    const timer = setTimeout(async () => {
      try {
        setStatus('saving');
        await onSave(valueRef.current);
        setStatus('saved');
      } catch (e) {
        console.error('Auto-save failed', e);
        setStatus('error');
      }
    }, debounceMs);

    return () => clearTimeout(timer);
  }, [value, onSave, debounceMs, status]);

  return status;
}
