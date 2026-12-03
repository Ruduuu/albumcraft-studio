import React from 'react';
import { ChevronDown } from 'lucide-react';

interface SelectProps {
  value: string;
  onChange: (value: string) => void;
  options: { label: string; value: string }[];
  style?: React.CSSProperties;
  className?: string;
}

export function Select({ value, onChange, options, style, className }: SelectProps) {
  return (
    <div style={{ position: 'relative', ...style }}>
      <select
        className={`select-field ${className || ''}`}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      <ChevronDown
        size={14}
        style={{
          position: 'absolute',
          right: 8,
          top: '50%',
          transform: 'translateY(-50%)',
          pointerEvents: 'none',
          color: 'var(--text-muted)',
        }}
      />
    </div>
  );
}

interface SliderProps {
  value: number;
  onChange: (v: number) => void;
  min: number;
  max: number;
  step?: number;
  label?: string;
  showValue?: boolean;
  unit?: string;
  style?: React.CSSProperties;
}

export function Slider({ value, onChange, min, max, step = 1, label, showValue = true, unit = '', style }: SliderProps) {
  return (
    <div style={{ ...style }}>
      {(label || showValue) && (
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
          {label && <span className="prop-label" style={{ minWidth: 'auto' }}>{label}</span>}
          {showValue && (
            <span style={{ fontSize: 11, color: 'var(--text-secondary)' }}>
              {typeof value === 'number' ? value.toFixed(step < 0.1 ? 2 : 0) : value}{unit}
            </span>
          )}
        </div>
      )}
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        style={{ width: '100%' }}
      />
    </div>
  );
}

interface NumberInputProps {
  value: number;
  onChange: (v: number) => void;
  min?: number;
  max?: number;
  step?: number;
  style?: React.CSSProperties;
  label?: string;
}

export function NumberInput({ value, onChange, min, max, step = 1, style, label }: NumberInputProps) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 4, ...style }}>
      {label && <span className="prop-label">{label}</span>}
      <input
        type="number"
        className="prop-input"
        value={Math.round(value)}
        min={min}
        max={max}
        step={step}
        onChange={(e) => {
          const v = Number(e.target.value);
          if (!isNaN(v)) onChange(v);
        }}
      />
    </div>
  );
}

interface ColorPickerProps {
  value: string;
  onChange: (color: string) => void;
  label?: string;
}

export function ColorPicker({ value, onChange, label }: ColorPickerProps) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
      {label && <span className="prop-label">{label}</span>}
      <div style={{ position: 'relative' }}>
        <input
          type="color"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          style={{
            width: 32,
            height: 24,
            padding: 0,
            border: '1px solid var(--border-default)',
            borderRadius: 4,
            cursor: 'pointer',
            backgroundColor: 'transparent',
          }}
        />
      </div>
      <input
        type="text"
        className="prop-input"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        style={{ width: 80, fontFamily: 'monospace', fontSize: 11 }}
      />
    </div>
  );
}

interface ToggleProps {
  checked: boolean;
  onChange: (v: boolean) => void;
  label?: string;
}

export function Toggle({ checked, onChange, label }: ToggleProps) {
  return (
    <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer' }}>
      <div
        onClick={() => onChange(!checked)}
        style={{
          width: 36,
          height: 20,
          borderRadius: 10,
          backgroundColor: checked ? 'var(--accent-primary)' : 'var(--border-default)',
          position: 'relative',
          transition: 'background-color 0.15s',
          flexShrink: 0,
        }}
      >
        <div
          style={{
            width: 14,
            height: 14,
            borderRadius: '50%',
            backgroundColor: '#fff',
            position: 'absolute',
            top: 3,
            left: checked ? 19 : 3,
            transition: 'left 0.15s',
          }}
        />
      </div>
      {label && <span style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{label}</span>}
    </label>
  );
}

interface ToastProps {
  message: string;
  type?: 'success' | 'error' | 'info';
}

export function Toast({ message, type = 'info' }: ToastProps) {
  const bgColors = {
    success: '#1a3a1a',
    error: '#3a1a1a',
    info: '#1a1a3a',
  };
  const borderColors = {
    success: 'var(--success)',
    error: 'var(--danger)',
    info: 'var(--accent-blue)',
  };
  return (
    <div
      className="animate-fade-in"
      style={{
        position: 'fixed',
        bottom: 60,
        left: '50%',
        transform: 'translateX(-50%)',
        background: bgColors[type],
        border: `1px solid ${borderColors[type]}`,
        borderRadius: 8,
        padding: '10px 20px',
        fontSize: 13,
        color: 'var(--text-primary)',
        zIndex: 9999,
        boxShadow: '0 4px 20px rgba(0,0,0,0.4)',
        pointerEvents: 'none',
        whiteSpace: 'nowrap',
      }}
    >
      {message}
    </div>
  );
}
