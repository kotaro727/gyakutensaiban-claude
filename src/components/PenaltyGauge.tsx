import './PenaltyGauge.css';

interface PenaltyGaugeProps {
  current: number;
  max: number;
}

export default function PenaltyGauge({ current, max }: PenaltyGaugeProps) {
  const remaining = max - current;

  return (
    <div className="penalty-gauge">
      <span className="penalty-label">ペナルティ</span>
      <div className="penalty-bar">
        {Array.from({ length: max }, (_, i) => (
          <div
            key={i}
            className={`penalty-segment ${i < remaining ? 'active' : 'depleted'}`}
          />
        ))}
      </div>
    </div>
  );
}
