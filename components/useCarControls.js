'use client';

import { useState, useEffect } from 'react';

export function useCarControls() {
  const [keys, setKeys] = useState({
    forward: false,
    backward: false,
    left: false,
    right: false,
  });

  useEffect(() => {
    const handleKeyDown = event => {
      const key = event.key.toLowerCase();
      switch (key) {
        case 'w':
        case 'arrowup':
          event.preventDefault();
          setKeys(prev => ({ ...prev, forward: true }));
          break;
        case 's':
        case 'arrowdown':
          event.preventDefault();
          setKeys(prev => ({ ...prev, backward: true }));
          break;
        case 'a':
        case 'arrowleft':
          event.preventDefault();
          setKeys(prev => ({ ...prev, left: true }));
          break;
        case 'd':
        case 'arrowright':
          event.preventDefault();
          setKeys(prev => ({ ...prev, right: true }));
          break;
      }
    };

    const handleKeyUp = event => {
      const key = event.key.toLowerCase();
      switch (key) {
        case 'w':
        case 'arrowup':
          event.preventDefault();
          setKeys(prev => ({ ...prev, forward: false }));
          break;
        case 's':
        case 'arrowdown':
          event.preventDefault();
          setKeys(prev => ({ ...prev, backward: false }));
          break;
        case 'a':
        case 'arrowleft':
          event.preventDefault();
          setKeys(prev => ({ ...prev, left: false }));
          break;
        case 'd':
        case 'arrowright':
          event.preventDefault();
          setKeys(prev => ({ ...prev, right: false }));
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, []);

  return keys;
}
