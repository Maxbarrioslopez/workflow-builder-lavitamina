import { mockPipeline } from '../data/mockData';

const stageColors: Record<string, string> = {
  'Nuevo lead': '#6366f1',
  Contactado: '#06b6d4',
  Agendado: '#f59e0b',
  'Propuesta enviada': '#8b5cf6',
  Ganado: '#10b981',
  Perdido: '#ef4444',
  Nutrición: '#ec4899',
};

export default function PipelineBoard() {
  return (
    <div className="pipeline-board">
      {mockPipeline.stages.map((stage) => {
        const opps = mockPipeline.opportunities.filter((o) => o.stage === stage);
        return (
          <div key={stage} className="pipeline-column">
            <div className="pipeline-stage-header" style={{ borderTopColor: stageColors[stage] || '#94a3b8' }}>
              <span>{stage}</span>
              <span className="stage-count">{opps.length}</span>
            </div>
            <div className="pipeline-cards">
              {opps.map((opp) => (
                <div key={opp.id} className="pipeline-card">
                  <div className="pipeline-card-name">{opp.name}</div>
                  <div className="pipeline-card-meta">
                    <span>{opp.source}</span>
                    <span className="pipeline-card-value">${opp.value.toLocaleString()}</span>
                  </div>
                  <div className="pipeline-card-footer">
                    <span className="pipeline-card-agent">{opp.agent}</span>
                    <span className="pipeline-card-next">{opp.next}</span>
                  </div>
                </div>
              ))}
              {opps.length === 0 && (
                <div className="pipeline-empty">Sin oportunidades</div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
