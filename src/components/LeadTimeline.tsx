import { mockTimeline } from '../data/mockData';

const typeColors: Record<string, string> = {
  lead: '#6366f1',
  whatsapp: '#10b981',
  email: '#3b82f6',
  task: '#f59e0b',
  stage: '#8b5cf6',
  calendar: '#ec4899',
};

export default function LeadTimeline() {
  return (
    <div className="timeline">
      {mockTimeline.map((ev, i) => (
        <div key={i} className="timeline-item">
          <div className="timeline-dot" style={{ borderColor: typeColors[ev.type] || '#94a3b8' }} />
          {i < mockTimeline.length - 1 && <div className="timeline-line" />}
          <div className="timeline-icon">{ev.icon}</div>
          <div className="timeline-content">
            <div className="timeline-header">
              <span className="timeline-title">{ev.title}</span>
              <span className="timeline-time">{ev.time}</span>
            </div>
            <div className="timeline-desc">{ev.desc}</div>
          </div>
        </div>
      ))}
    </div>
  );
}
