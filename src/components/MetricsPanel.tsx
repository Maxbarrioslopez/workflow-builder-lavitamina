import { mockMetrics } from '../data/mockData';

const metricIcons: Record<string, string> = {
  leadsCaptured: '👤',
  responseRate: '💬',
  appointmentsScheduled: '📅',
  opportunitiesWon: '🏆',
  pipelineValue: '💰',
};

export default function MetricsPanel() {
  const items = Object.entries(mockMetrics);

  return (
    <div className="metrics-panel">
      <div className="metrics-grid">
        {items.map(([key, metric]) => (
          <div key={key} className="metric-card">
            <div className="metric-icon">{metricIcons[key] || '📊'}</div>
            <div className="metric-info">
              <div className="metric-value">{metric.value}</div>
              <div className="metric-label">
                {key.replace(/([A-Z])/g, ' $1').replace(/^./, (s) => s.toUpperCase())}
              </div>
            </div>
            <div className="metric-change">{metric.change}</div>
          </div>
        ))}
      </div>
      <div className="metrics-insight">
        Este mockup muestra cómo un workflow podría transformar leads en oportunidades comerciales
        mediante seguimiento automatizado multicanal.
      </div>
    </div>
  );
}
