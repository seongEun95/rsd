"use client";

import { useEffect, useState } from "react";

interface NowState {
  date: string;
  time: string;
}

function format(d: Date): NowState {
  const p = (n: number) => n.toString().padStart(2, "0");
  return {
    date: `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`,
    time: `${p(d.getHours())}:${p(d.getMinutes())}:${p(d.getSeconds())}`,
  };
}

/**
 * useNow — returns current date/time updated every second.
 * Returns null on the server / before hydration to prevent mismatch.
 */
export function useNow(): NowState | null {
  const [now, setNow] = useState<NowState | null>(null);

  useEffect(() => {
    const tick = () => setNow(format(new Date()));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  return now;
}
