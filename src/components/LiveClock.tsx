import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

const dateFormat = new Intl.DateTimeFormat("en-US", {
  weekday: "short",
  month: "short",
  day: "2-digit",
  year: "numeric",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hourCycle: "h23",
  timeZoneName: "short",
});

function formatNow(): string {
  const now = performance.timeOrigin + performance.now();
  const parts = Object.fromEntries(
    dateFormat.formatToParts(new Date(Math.floor(now))).map((p) => [p.type, p.value]),
  );
  const fraction = String(Math.floor((now % 1000) * 10)).padStart(4, "0");

  return `${parts.weekday} ${parts.month} ${parts.day} ${parts.year} ` +
    `${parts.hour}:${parts.minute}:${parts.second}.${fraction} ${parts.timeZoneName}`;
}

const LiveClock = () => {
  const prefersReducedMotion = useReducedMotion();
  const [now, setNow] = useState(formatNow);

  useEffect(() => {
    const id = window.setInterval(() => setNow(formatNow()), prefersReducedMotion ? 1000 : 40);
    return () => window.clearInterval(id);
  }, [prefersReducedMotion]);

  return <div className="font-mono text-sm text-tertiary">{now}</div>;
};

export default LiveClock;
