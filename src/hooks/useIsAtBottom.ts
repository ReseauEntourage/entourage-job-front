import { useWindowScrollPosition } from '@n8tb1t/use-scroll-position';
import { useWindowHeight } from '@react-hook/window-size';
import { useEffect, useState } from 'react';
import { usePrevious } from '@/src/hooks/utils';

// Browsers with a fractional device pixel ratio (zoom, HiDPI) can cap `scrollY`
// up to a pixel below the exact bottom, so a strict comparison would never match.
const BOTTOM_TOLERANCE_PX = 5;

export const useIsAtBottom = (
  setOffset?: (offset: ((prevOffset: number) => number) | number) => void
) => {
  const [isAtBottom, setIsAtBottom] = useState(false);
  const prevIsAtBottom = usePrevious(isAtBottom);
  const windowHeight = useWindowHeight();

  useEffect(() => {
    if (isAtBottom && isAtBottom !== prevIsAtBottom) {
      if (setOffset) {
        setOffset((prevOffset) => {
          return prevOffset + 1;
        });
      }
    }
  }, [setOffset, isAtBottom, prevIsAtBottom]);

  // In v4 `currPos.y` is the positive scroll offset (it was negated in v2).
  // The state must be derived from the position alone: v4 always hands the
  // latest state to the callback, so depending on `isAtBottom` would make it
  // flip on every scroll event while staying at the bottom.
  //
  // v4 also calls the callback once on mount with `y = 0`. On a page that is
  // still short (loading skeleton) that would read as "at the bottom" and leave
  // the state stuck on `true`, so later scrolls to the bottom would never be a
  // false -> true transition. Being at the bottom requires an actual scroll.
  useWindowScrollPosition(({ currPos }) => {
    setIsAtBottom(
      currPos.y > 0 &&
        currPos.y >=
          document.body.offsetHeight - windowHeight - BOTTOM_TOLERANCE_PX
    );
  });
};
