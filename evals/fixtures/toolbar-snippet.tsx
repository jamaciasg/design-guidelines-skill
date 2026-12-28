// Synthetic fixture for eval 1. Not real DragoNote code.
export function MiniToolbar() {
  return (
    <div className="group flex items-center gap-1">
      <button className="h-7 w-7" onClick={() => setTool('pen')}>
        <PenIcon />
      </button>
      <button className="h-7 w-7" onClick={() => setTool('eraser')}>
        <EraserIcon />
      </button>
      <button className="h-7 w-7" onClick={() => { if (window.confirm('Clear?')) clearInk(); }}>
        <TrashIcon />
      </button>
      <button className="h-7 w-7 opacity-0 group-hover:opacity-100" onClick={() => setMenuOpen(true)}>
        <MoreIcon />
      </button>
    </div>
  );
}
