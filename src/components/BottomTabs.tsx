import { useState } from 'react';
import PipelineBoard from './PipelineBoard';
import LeadTimeline from './LeadTimeline';
import WorkflowLogs from './WorkflowLogs';
import MetricsPanel from './MetricsPanel';

const tabs = [
  { id: 'pipeline', label: 'Pipeline', icon: '🔄' },
  { id: 'history', label: 'Historial', icon: '📋' },
  { id: 'logs', label: 'Logs', icon: '📝' },
  { id: 'metrics', label: 'Métricas', icon: '📊' },
];

export default function BottomTabs() {
  const [active, setActive] = useState('pipeline');

  return (
    <section className="bottom-panel">
      <div className="bottom-tabs">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            className={`bottom-tab ${active === tab.id ? 'active' : ''}`}
            onClick={() => setActive(tab.id)}
          >
            <span className="tab-icon">{tab.icon}</span>
            <span>{tab.label}</span>
          </button>
        ))}
      </div>
      <div className="bottom-content">
        {active === 'pipeline' && <PipelineBoard />}
        {active === 'history' && <LeadTimeline />}
        {active === 'logs' && <WorkflowLogs />}
        {active === 'metrics' && <MetricsPanel />}
      </div>
    </section>
  );
}
