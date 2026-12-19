import { describe, expect, it } from 'vitest';
import { moveOverlayBounds, recoverOverlayBounds } from './overlayGeometry';

describe('floating recording window geometry in DIP', () => {
  it('drags across a negative-coordinate display without changing the grab offset', () => {
    expect(moveOverlayBounds({x:201,y:28,width:596,height:78},{x:230,y:57},{x:-420,y:111}))
      .toEqual({x:-449,y:82,width:596,height:78});
  });
  it('recovers the whole bar on drop or when the previous work area disappears', () => {
    const bar={x:-1500,y:-196,width:596,height:78};
    expect(recoverOverlayBounds(bar,{x:-960,y:-120,width:960,height:900}))
      .toEqual({x:-960,y:-120,width:596,height:78});
    expect(recoverOverlayBounds(bar,{x:0,y:30,width:1280,height:720}))
      .toEqual({x:0,y:30,width:596,height:78});
  });
  it('does not compound rounded outer bounds over repeated drops', () => {
    const area = { x: 0, y: 0, width: 960, height: 600 };
    let bar = { x: 87, y: 305, width: 600, height: 83 };
    for (let i = 0; i < 20; i++) {
      const target = recoverOverlayBounds(bar, area);
      expect(target).toEqual({ x: 87, y: 305, width: 596, height: 78 });
      bar = { ...target, height: target.height + 1 };
    }
    expect(recoverOverlayBounds({ ...bar, width: 340, height: 50 }, area).width).toBe(596);
  });
  it('fits the newly selected work area after a scale or topology change', () => {
    expect(recoverOverlayBounds({x:605,y:780,width:596,height:78},{x:320,y:512,width:490,height:70}))
      .toEqual({x:320,y:512,width:490,height:70});
  });
});
