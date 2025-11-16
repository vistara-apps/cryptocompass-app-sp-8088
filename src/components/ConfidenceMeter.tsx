interface ConfidenceMeterProps {
  score: number;
}

export default function ConfidenceMeter({ score }: ConfidenceMeterProps) {
  const getColor = () => {
    if (score >= 75) return 'text-success';
    if (score >= 50) return 'text-warning';
    return 'text-danger';
  };

  const getZone = () => {
    if (score >= 75) return 'High Confidence - Trade with conviction';
    if (score >= 50) return 'Moderate - Use caution';
    return 'Low Confidence - Avoid new positions';
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm text-text-secondary">Confidence Score</span>
        <span className={`text-3xl font-bold ${getColor()}`}>{score}%</span>
      </div>
      <div className="w-full h-3 bg-surface rounded-full overflow-hidden">
        <div
          className={`h-full transition-all duration-500 ${
            score >= 75 ? 'bg-success' : score >= 50 ? 'bg-warning' : 'bg-danger'
          }`}
          style={{ width: `${score}%` }}
        />
      </div>
      <p className="text-xs text-text-secondary mt-2">{getZone()}</p>
    </div>
  );
}