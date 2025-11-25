import { useEffect, useState } from "react";

type TimeSinceEventProps = {
  initialEventDate: Date;
  updateInterval?: number;
};
export default function TimeSinceEvent({
  initialEventDate,
  updateInterval = 1000,
}: TimeSinceEventProps) {
  const [time, setTime] = useState<{
    days: number;
    hours: number;
    minutes: number;
    seconds: number;
  }>({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const startDate = initialEventDate.getTime();

    const updateTime = () => {
      setTime({
        days: Math.floor((Date.now() - startDate) / (1000 * 60 * 60 * 24)),
        hours: Math.floor(((Date.now() - startDate) / (1000 * 60 * 60)) % 24),
        minutes: Math.floor(((Date.now() - startDate) / (1000 * 60)) % 60),
        seconds: Math.floor(((Date.now() - startDate) / 1000) % 60),
      });
    };

    // Update immediately
    updateTime();

    // Update every second
    const interval = setInterval(updateTime, updateInterval);

    return () => clearInterval(interval);
  }, [initialEventDate, updateInterval]);

  return (
    <div className="p-1 rounded-xl border border-solid border-purple-200 bg-purple-100 shadow-md shadow-purple-300/50">
      <p className="text-md py-1 px-2">Time spent coding:</p>

      <div className="grid grid-cols-4 grid-rows-2 rounded-xl border border-purple-200 p-4 bg-white justify-items-center items-center gap-1">
        <span className="text-xs">DAYS</span>
        <span className="text-xs">HOURS</span>
        <span className="text-xs">MINUTES</span>
        <span className="text-xs">SECONDS</span>
        <span className="text-stone-900 font-bold">{time.days}</span>
        <span className="text-stone-900 font-bold">{time.hours}</span>
        <span className="text-stone-900 font-bold">{time.minutes}</span>
        <span className="text-stone-900 font-bold">{time.seconds}</span>
      </div>
    </div>
  );
}
