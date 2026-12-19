import type { IpcMainInvokeEvent } from 'electron';
import { expect, it, vi } from 'vitest';
import { createExportHandlers } from './ipcHandlers';
import type { ExportService } from './service';

it('uses validated export options and restricts estimates to the editor without starting an export', () => {
  const estimate = vi.fn(() => 256);
  const start = vi.fn();
  const editor = {} as IpcMainInvokeEvent;
  const service = { estimate, start } as unknown as ExportService;
  const handler = createExportHandlers(service, (sender) => sender === editor)['export:estimate'];
  const id = 'dfb70acb-3d13-4af5-9afb-367e26e60ad5';
  const gif = { format: 'gif', width: 720, fps: 15 } as const;
  expect(() => handler.parseArgs([id, { ...gif, width: 0 }])).toThrow();
  expect(() => handler.parseArgs(['not-an-id', gif])).toThrow();
  expect(() => handler.handle({} as IpcMainInvokeEvent, id, gif)).toThrow(/editor/);
  expect(estimate).not.toHaveBeenCalled();
  expect(handler.handle(editor, ...handler.parseArgs([id, gif]))).toBe(256);
  expect(estimate).toHaveBeenCalledWith(id, gif);
  expect(start).not.toHaveBeenCalled();
});
