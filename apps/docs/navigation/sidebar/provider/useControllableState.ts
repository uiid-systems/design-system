"use client";

import { useCallback, useRef, useState } from "react";

type UseControllableStateOptions<T> = {
  /** `undefined` means uncontrolled. `null` is a real value. */
  value: T | undefined;
  defaultValue: T;
  onChange?: (value: T) => void;
  isEqual?: (a: T, b: T) => boolean;
};

export const useControllableState = <T>({
  value,
  defaultValue,
  onChange,
  isEqual = Object.is,
}: UseControllableStateOptions<T>) => {
  const [uncontrolledValue, setUncontrolledValue] = useState(defaultValue);
  const isControlled = value !== undefined;
  const current = isControlled ? value : uncontrolledValue;

  const latest = useRef(current);
  latest.current = current;
  /** What a controlled value was last asked to be, until the parent has had the chance to pass it back. */
  const asked = useRef<{ value: T } | null>(null);

  const onChangeRef = useRef(onChange);
  onChangeRef.current = onChange;
  const isEqualRef = useRef(isEqual);
  isEqualRef.current = isEqual;
  const isControlledRef = useRef(isControlled);
  isControlledRef.current = isControlled;

  const setValue = useCallback((next: T | ((previous: T) => T)) => {
    const previous = asked.current ? asked.current.value : latest.current;
    const resolved =
      typeof next === "function"
        ? (next as (previous: T) => T)(previous)
        : next;
    if (isEqualRef.current(previous, resolved)) return;

    // A controlled value only moves when the parent passes it back.
    if (!isControlledRef.current) {
      latest.current = resolved;
      setUncontrolledValue(resolved);
    } else {
      // Changes made together build on each other, as when one page closes a panel and the next opens it. A value the
      // parent refuses is forgotten.
      if (!asked.current) queueMicrotask(() => (asked.current = null));
      asked.current = { value: resolved };
    }
    onChangeRef.current?.(resolved);
  }, []);

  return [current, setValue] as const;
};
