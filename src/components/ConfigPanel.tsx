import type { Node } from '@xyflow/react';
import { nodeConfigs } from '../data/mockData';

const globalVariables = [
  { name: '{{nombre}}', desc: 'Nombre del lead' },
  { name: '{{telefono}}', desc: 'Teléfono del lead' },
  { name: '{{email}}', desc: 'Email del lead' },
  { name: '{{servicio_interes}}', desc: 'Servicio de interés' },
  { name: '{{origen}}', desc: 'Origen del lead' },
  { name: '{{fecha_agendada}}', desc: 'Fecha de cita agendada' },
];

type Props = { selectedNode: Node | null };

export default function ConfigPanel({ selectedNode }: Props) {
  const config = selectedNode ? nodeConfigs[selectedNode.id] : null;

  if (!config) {
    return (
      <aside className="config-panel">
        <div className="config-empty">
          <div className="config-empty-icon">👈</div>
          <div className="config-empty-text">Selecciona un nodo en el canvas para ver su configuración</div>
        </div>
      </aside>
    );
  }

  return (
    <aside className="config-panel">
      <div className="config-header">
        <div className="config-title">{config.title}</div>
        <span className={`config-type type-${config.type.toLowerCase()}`}>{config.type}</span>
      </div>

      <div className="config-section config-fields">
        {config.fields.map((f, i) => (
          <div key={i} className="config-field">
            <div className="field-label">{f.label}</div>
            <div className="field-value">{f.value}</div>
          </div>
        ))}
      </div>

      <div className="config-section config-buttons">
        {config.buttons.map((b, i) => (
          <button
            key={i}
            className={`btn btn-sm ${b.disabled ? 'btn-disabled' : 'btn-outline'}`}
            disabled={b.disabled}
            onClick={() => !b.disabled && alert(`Acción simulada: ${b.label}`)}
          >
            {b.label}
          </button>
        ))}
      </div>

      {config.variables && (
        <>
          <div className="config-section config-section-title">Plantilla del mensaje</div>
          <div className="config-section config-template">
            <code>
              Hola {'{{nombre}}'}, vimos tu solicitud por {'{{servicio_interes}}'}. ¿Quieres agendar una llamada?
            </code>
          </div>
        </>
      )}

      <div className="config-section config-section-title">Variables disponibles</div>
      <div className="config-section config-variables">
        {globalVariables.map((v, i) => (
          <div key={i} className="var-chip">
            <code>{v.name}</code>
            <span className="var-desc">{v.desc}</span>
          </div>
        ))}
      </div>
    </aside>
  );
}
