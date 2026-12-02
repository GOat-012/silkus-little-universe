import React, { useEffect, useState } from "react";
import { Heart, Clock } from "lucide-react";
import { universeConfig } from "../data/config";
import { calculateRelationshipDuration } from "../utils/timeCounter";

interface LiveRelationshipCounterProps {
  compact?: boolean;
}

export const LiveRelationshipCounter: React.FC<LiveRelationshipCounterProps> = ({
  compact = false,
}) => {
  const [duration, setDuration] = useState(() =>
    calculateRelationshipDuration(universeConfig.relationshipStartDate)
  );

  useEffect(() => {
    const id = window.setInterval(() => {
      setDuration(calculateRelationshipDuration(universeConfig.relationshipStartDate));
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  const units = [
    { label: "Years", value: duration.years },
    { label: "Months", value: duration.months },
    { label: "Days", value: duration.days },
    { label: "Hours", value: duration.hours },
    { label: "Mins", value: duration.minutes },
    ...(compact ? [] : [{ label: "Secs", value: duration.seconds }]),
  ];

  return (
    <div
      className={`glass-card rounded-3xl ${
        compact ? "p-4 sm:p-5" : "p-5 sm:p-7"
      } relative overflow-hidden`}
    >
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-pink-100 text-pink-600">
            <Heart className="h-4 w-4 fill-pink-500" />
          </span>
          <div>
            <p className="text-xs font-semibold tracking-wide text-pink-600 uppercase">
              Since {universeConfig.relationshipStartDisplay}
            </p>
            <p className="text-sm font-semibold text-purple-950">
              Together for {duration.totalDays.toLocaleString("en-IN")} days ✨
            </p>
          </div>
        </div>
        <span className="inline-flex items-center gap-1 rounded-full bg-purple-50 px-2.5 py-1 text-[11px] font-medium text-purple-700">
          <Clock className="h-3 w-3" />
          IST (Asia/Kolkata)
        </span>
      </div>

      <div
        className={`grid gap-2 ${
          compact ? "grid-cols-5" : "grid-cols-3 sm:grid-cols-6"
        }`}
      >
        {units.map((u) => (
          <div
            key={u.label}
            className="flex flex-col items-center justify-center rounded-2xl border border-pink-100/90 bg-white/85 px-1.5 py-2.5 text-center shadow-2xs"
          >
            <span className="font-display text-xl font-bold text-purple-950 sm:text-2xl">
              {String(u.value).padStart(2, "0")}
            </span>
            <span className="text-[10px] font-semibold tracking-wide text-pink-600 uppercase sm:text-[11px]">
              {u.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};
