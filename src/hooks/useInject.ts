import { consola } from 'consola';
import { RefObject, useEffect, useRef, useState } from 'react';

import { untilTrue } from '@/scripts/whenMounted';

interface InjectOptions {
  debug?: string;
  id?: string;
  inverse?: boolean;
  onError?: (error: Error) => void;
  onStart?: (ele: HTMLDivElement) => void;
  onSuccess?: (ele: HTMLDivElement) => void;
  parent?: string;
}
export const useInject = (
  ref: RefObject<HTMLDivElement>,
  /** A selector, or several tried in order (e.g. one per Gradio version). */
  selectors: string | string[],
  { onSuccess, onError, debug, id, onStart, parent, inverse }: InjectOptions = {},
) => {
  const [isLoading, setIsLoading] = useState(true);
  const [element, setElement] = useState<HTMLDivElement>();
  const isInject = useRef(false);
  useEffect(() => {
    if (isInject.current) return;

    const find = (): HTMLDivElement | null => {
      const root = parent ? (gradioApp().querySelector(parent) as HTMLDivElement | null) : gradioApp();
      for (const selector of [selectors].flat()) {
        const ele = root?.querySelector(selector) as HTMLDivElement | null;
        if (ele) return ele;
      }
      return null;
    };
    const inject = (ele: HTMLDivElement) => {
      // where it goes may itself be mounted late (Gradio 6 mounts a tab when it is first opened)
      if (!inverse && !ref.current) return false;
      if (id) ele.id = id;
      onStart?.(ele);
      if (inverse && ref.current) {
        ele.append(ref.current);
      } else {
        ref.current?.append(ele);
      }
      setElement(ele);
      onSuccess?.(ele);
      isInject.current = true;
      setIsLoading(false);
      if (debug) consola.success(`🤯 ${debug}`);
      return true;
    };

    // Gradio 6 mounts img2img, Settings and the extensions' tabs only once they are opened:
    // what is not there yet is injected when it appears
    let reported = false;
    return untilTrue(() => {
      try {
        const ele = find();
        if (ele && inject(ele)) return true;
        if (debug && !reported) {
          reported = true;
          consola.info(`🤯 ${debug}`, `waiting for: ${selectors}`);
        }
        return false;
      } catch (error: any) {
        console.error(error);
        onError?.(error);
        setIsLoading(false);
        if (debug) consola.error(`🤯 ${debug}`, error);
        return true;
      }
    });
  }, []);
  return {
    element,
    isLoaded: !isLoading,
    isLoading,
  };
};
