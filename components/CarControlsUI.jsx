'use client';

import { useCarControls } from './useCarControls';

export default function CarControlsUI() {
  const controls = useCarControls();

  return (
    <div
      style={{
        position: 'absolute',
        top: '20px',
        left: '20px',
        background: 'rgba(0, 0, 0, 0.7)',
        color: 'white',
        padding: '15px',
        borderRadius: '10px',
        fontFamily: 'monospace',
        fontSize: '14px',
        zIndex: 1000,
        pointerEvents: 'none',
      }}
    >
      <div style={{ marginBottom: '10px', fontWeight: 'bold', fontSize: '16px' }}>
        🚗 Car Controls
      </div>
      <div style={{ marginBottom: '5px' }}>
        <strong>W</strong> / <strong>↑</strong> - Forward{' '}
        {controls.forward && <span style={{ color: '#4caf50' }}>●</span>}
      </div>
      <div style={{ marginBottom: '5px' }}>
        <strong>S</strong> / <strong>↓</strong> - Backward{' '}
        {controls.backward && <span style={{ color: '#4caf50' }}>●</span>}
      </div>
      <div style={{ marginBottom: '5px' }}>
        <strong>A</strong> / <strong>←</strong> - Turn Left{' '}
        {controls.left && <span style={{ color: '#4caf50' }}>●</span>}
      </div>
      <div>
        <strong>D</strong> / <strong>→</strong> - Turn Right{' '}
        {controls.right && <span style={{ color: '#4caf50' }}>●</span>}
      </div>
    </div>
  );
}
