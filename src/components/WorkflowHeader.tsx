import { useState } from 'react';
import { mockWorkflows } from '../data/mockData';

export default function WorkflowHeader() {
  const [selected, setSelected] = useState(mockWorkflows[0]);

  return (
    <header className="wf-header">
      <div className="wf-header-left">
        <h1 className="wf-title">Workflows</h1>
        <span className={`wf-status status-${selected.status}`}>
          {selected.status === 'draft' ? 'Borrador' : 'Publicado'}
        </span>
      </div>

      <div className="wf-header-center">
        <select
          className="wf-select"
          value={selected.id}
          onChange={(e) => {
            const wf = mockWorkflows.find((w) => w.id === e.target.value);
            if (wf) setSelected(wf);
          }}
        >
          {mockWorkflows.map((w) => (
            <option key={w.id} value={w.id}>{w.name}</option>
          ))}
        </select>
      </div>

      <div className="wf-header-right">
        <button className="btn btn-outline" onClick={() => alert('Mockup: Workflow guardado (simulado)')}>
          Guardar mockup
        </button>
        <button className="btn btn-primary" disabled onClick={() => alert('Publicar workflow (simulado)')}>
          Publicar workflow
        </button>
      </div>
    </header>
  );
}
