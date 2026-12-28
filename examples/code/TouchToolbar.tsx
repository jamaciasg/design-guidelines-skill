import { useId, useRef, type KeyboardEvent } from 'react';

export type ToolId = 'lasso' | 'pen' | 'eraser' | 'laser' | 'hand';

type Tool = {
  id: ToolId;
  label: string;
  shortcut?: string;
};

const TOOLS: Tool[] = [
  { id: 'lasso', label: 'Lasso' },
  { id: 'pen', label: 'Pen', shortcut: 'P' },
  { id: 'eraser', label: 'Eraser', shortcut: 'E' },
  { id: 'laser', label: 'Laser pointer', shortcut: 'L' },
  { id: 'hand', label: 'Hand', shortcut: 'H' },
];

export type TouchToolbarProps = {
  activeTool: ToolId;
  onToolChange: (tool: ToolId) => void;
  /** Callers should handle undo/confirmation for destructive consequences. */
  onClearInk: () => void;
};

/**
 * Illustrative tool strip: persistent labels, 44px targets, pressed state,
 * roving arrow-key focus, and no hover-only affordance.
 */
export function TouchToolbar({ activeTool, onToolChange, onClearInk }: TouchToolbarProps) {
  const labelId = useId();
  const buttons = useRef<Array<HTMLButtonElement | null>>([]);

  function focusTool(index: number) {
    const button = buttons.current[index];
    button?.focus();
  }

  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const last = TOOLS.length - 1;
    let next: number | null = null;
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = index === last ? 0 : index + 1;
    else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = index === 0 ? last : index - 1;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = last;
    if (next === null) return;
    event.preventDefault();
    focusTool(next);
  }

  return (
    <div
      role="toolbar"
      aria-labelledby={labelId}
      aria-orientation="horizontal"
      className="inline-flex items-center gap-1 rounded-2xl border border-border bg-surface p-1 shadow-sm"
    >
      <span id={labelId} className="sr-only">
        Writing tools
      </span>
      {TOOLS.map((tool, index) => {
        const selected = activeTool === tool.id;
        return (
          <button
            key={tool.id}
            ref={(node) => {
              buttons.current[index] = node;
            }}
            type="button"
            aria-pressed={selected}
            aria-keyshortcuts={tool.shortcut}
            title={tool.shortcut ? `${tool.label} (${tool.shortcut})` : tool.label}
            onClick={() => onToolChange(tool.id)}
            onKeyDown={(event) => handleKeyDown(event, index)}
            className={[
              'inline-flex min-h-11 min-w-11 items-center justify-center rounded-xl px-3 text-sm font-medium',
              'transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2',
              selected ? 'bg-accent text-accent-foreground' : 'text-foreground hover:bg-surface-hover active:bg-surface-active',
            ].join(' ')}
          >
            {tool.label}
          </button>
        );
      })}
      <span aria-hidden="true" className="mx-1 h-6 w-px bg-border" />
      <button
        type="button"
        onClick={onClearInk}
        title="Clear ink"
        className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-xl px-3 text-sm font-medium text-danger focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 hover:bg-danger-subtle active:bg-danger-subtle"
      >
        Clear ink
      </button>
    </div>
  );
}
