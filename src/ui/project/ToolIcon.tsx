const paths = {
  undo: 'M9 5 3 11l6 6M3 11h11a6 6 0 0 1 6 6v2',
  redo: 'm15 5 6 6-6 6m6-6H10a6 6 0 0 0-6 6v2',
  camera: 'M4 5h10a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Zm12 5 6-4v12l-6-4M6 12h6m-3-3v6',
  reset: 'M20 10a8 8 0 0 0-14-3L3 10m0-6v6h6m-5 4a8 8 0 0 0 14 3l3-3m0 6v-6h-6',
  split: 'M5.5 3a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7Zm0 11a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7ZM8.4 8.5 21 20m-12.6-4.5L21 4',
  trash: 'M3 6h18M9 6V3h6v3M6 6l1 15h10l1-15m-8 4v7m4-7v7',
  trim: 'M6 3v18M18 3v18M3 7h18M3 17h18',
  settings: 'M3 7h4m5 0h9M3 17h10m5 0h3M7 7a2.5 2.5 0 1 0 5 0 2.5 2.5 0 1 0-5 0m6 10a2.5 2.5 0 1 0 5 0 2.5 2.5 0 1 0-5 0',
  collapse: 'M4 4h16v16H4zM14 4v16m-6-11 3 3-3 3',
};

export function ToolIcon({ name }: { name: keyof typeof paths }) {
  return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"
    strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={paths[name]} /></svg>;
}
