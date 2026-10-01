import { useEffect, useState } from "react";

const START_DELAY_MS = 600;
const TYPE_MS = 84;
const HOLD_MS = 1200;
const BACKSPACE_MS = 48;
const SELECT_MS = 500;
const PAUSE_MS = 290;

interface TypewriterState {
  text: string;
  selected: boolean;
}

/**
 * Cycles through `phrases`, typing each one out, holding it, then clearing it
 * either by backspacing or by "select all" + delete. A phrase never repeats
 * back to back. When disabled (reduced motion) it settles on the first phrase.
 */
export function useTypewriter(phrases: readonly string[], enabled: boolean): TypewriterState {
  const [state, setState] = useState<TypewriterState>({
    text: enabled ? "" : phrases[0] ?? "",
    selected: false,
  });

  useEffect(() => {
    if (!enabled) {
      setState({ text: phrases[0] ?? "", selected: false });
      return;
    }

    let timer: number | undefined;
    const wait = (ms: number) =>
      new Promise<void>((resolve) => {
        timer = window.setTimeout(resolve, ms);
      });

    const run = async () => {
      await wait(START_DELAY_MS);
      let last = -1;

      while (true) {
        let next = last === -1 ? 0 : Math.floor(Math.random() * phrases.length);
        while (next === last && phrases.length > 1) {
          next = Math.floor(Math.random() * phrases.length);
        }
        last = next;
        const word = phrases[next];

        for (let i = 1; i <= word.length; i++) {
          setState({ text: word.slice(0, i), selected: false });
          await wait(TYPE_MS);
        }
        await wait(HOLD_MS);

        if (Math.random() < 0.5) {
          for (let i = word.length - 1; i >= 0; i--) {
            setState({ text: word.slice(0, i), selected: false });
            await wait(BACKSPACE_MS);
          }
        } else {
          setState({ text: word, selected: true });
          await wait(SELECT_MS);
          setState({ text: "", selected: false });
        }
        await wait(PAUSE_MS);
      }
    };

    void run();
    // Clearing the pending timeout leaves the awaiting promise unresolved, which
    // stops the loop; no further state updates can happen after cleanup.
    return () => window.clearTimeout(timer);
  }, [phrases, enabled]);

  return state;
}
