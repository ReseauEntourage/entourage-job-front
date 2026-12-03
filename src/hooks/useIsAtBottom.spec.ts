import { renderHook, act } from '@testing-library/react';
// eslint-disable-next-line import-x/no-named-as-default
import expect from 'expect';
import { useIsAtBottom } from './useIsAtBottom';

let scrollCallback: (args: { currPos: { x: number; y: number } }) => void;

jest.mock('@n8tb1t/use-scroll-position', () => ({
  useWindowScrollPosition: (cb: typeof scrollCallback) => {
    scrollCallback = cb;
  },
}));
// ESM-only dependency, see the note in useContactEligibility.spec.tsx.
jest.mock('@react-hook/window-size', () => ({ useWindowHeight: () => 800 }));

const scrollTo = (y: number) =>
  act(() => scrollCallback({ currPos: { x: 0, y } }));

describe('useIsAtBottom', () => {
  beforeEach(() => {
    Object.defineProperty(document.body, 'offsetHeight', {
      configurable: true,
      value: 2000,
    });
  });

  it('increments the offset once when the bottom is reached', () => {
    const setOffset = jest.fn();
    renderHook(() => useIsAtBottom(setOffset));

    scrollTo(100);
    expect(setOffset).not.toHaveBeenCalled();

    scrollTo(1200);
    expect(setOffset).toHaveBeenCalledTimes(1);
    expect(setOffset.mock.calls[0][0](5)).toBe(6);
  });

  it('can trigger again after leaving the bottom', () => {
    const setOffset = jest.fn();
    renderHook(() => useIsAtBottom(setOffset));

    scrollTo(1500);
    scrollTo(100);
    scrollTo(1500);
    expect(setOffset).toHaveBeenCalledTimes(2);
  });

  it('does not re-trigger on repeated scroll events at the bottom', () => {
    const setOffset = jest.fn();
    renderHook(() => useIsAtBottom(setOffset));

    scrollTo(1500);
    scrollTo(1500);
    scrollTo(1500);
    expect(setOffset).toHaveBeenCalledTimes(1);
  });

  it('ignores the initial call made at the top of a short page', () => {
    const setOffset = jest.fn();
    Object.defineProperty(document.body, 'offsetHeight', {
      configurable: true,
      value: 500,
    });
    renderHook(() => useIsAtBottom(setOffset));

    scrollTo(0);
    expect(setOffset).not.toHaveBeenCalled();

    // The page grows once the data is loaded, then the user scrolls down.
    Object.defineProperty(document.body, 'offsetHeight', {
      configurable: true,
      value: 5000,
    });
    scrollTo(4200);
    expect(setOffset).toHaveBeenCalledTimes(1);
  });

  it('treats a position a few pixels above the bottom as the bottom', () => {
    const setOffset = jest.fn();
    renderHook(() => useIsAtBottom(setOffset));

    // Exact bottom is 2000 - 800 = 1200: fractional scrollY can stop at 1199.4.
    scrollTo(1199.4);
    expect(setOffset).toHaveBeenCalledTimes(1);
  });

  it('works without a setOffset callback', () => {
    renderHook(() => useIsAtBottom());
    expect(() => scrollTo(1500)).not.toThrow();
  });
});
