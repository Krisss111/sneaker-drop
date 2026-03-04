import { useCountdown } from '../hooks/useCountdown';

interface CountdownProps {
  targetDate: string;
  className?: string;
  compact?: boolean;
}

export default function Countdown({ targetDate, className = '', compact = false }: CountdownProps) {
  const { days, hours, minutes, seconds, total } = useCountdown(targetDate);

  if (total === 0) {
    return (
      <span className={`font-display text-2xl text-orange text-glow-orange tracking-widest ${className}`}>
        LIVE NOW!
      </span>
    );
  }

  const pads = (n: number) => String(n).padStart(2, '0');

  if (compact) {
    return (
      <span className={`font-display text-lg tracking-wider ${className}`}>
        {days > 0 ? `${days}D ` : ''}{pads(hours)}:{pads(minutes)}:{pads(seconds)}
      </span>
    );
  }

  const blocks = [
    { label: 'DAYS', value: days },
    { label: 'HRS', value: hours },
    { label: 'MIN', value: minutes },
    { label: 'SEC', value: seconds },
  ];

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {blocks.map(({ label, value }, i) => (
        <div key={label} className="flex items-center gap-2">
          <div className="text-center">
            <div className="scoreboard-digit px-4 py-3 min-w-[60px] text-center">
              <span className="font-display text-4xl text-orange text-glow-orange flip-number">
                {pads(value)}
              </span>
            </div>
            <div className="font-display text-xs text-mist tracking-widest mt-2">{label}</div>
          </div>
          {i < 3 && (
            <span className="font-display text-3xl text-orange mb-5">:</span>
          )}
        </div>
      ))}
    </div>
  );
}
