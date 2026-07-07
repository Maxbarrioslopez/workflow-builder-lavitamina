import { nodeLibrary } from '../data/mockData';

export default function NodeLibrary() {
  return (
    <aside className="node-library">
      <div className="library-header">Biblioteca de nodos</div>

      <div className="library-category">
        <div className="category-title">
          <span className="category-dot dot-trigger" />
          Triggers
        </div>
        {nodeLibrary.triggers.map((n, i) => (
          <div key={i} className="library-item">
            <span className="item-icon">{n.icon}</span>
            <div className="item-text">
              <div className="item-title">{n.title}</div>
              <div className="item-desc">{n.desc}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="library-category">
        <div className="category-title">
          <span className="category-dot dot-action" />
          Acciones
        </div>
        {nodeLibrary.actions.map((n, i) => (
          <div key={i} className="library-item">
            <span className="item-icon">{n.icon}</span>
            <div className="item-text">
              <div className="item-title">{n.title}</div>
              <div className="item-desc">{n.desc}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="library-category">
        <div className="category-title">
          <span className="category-dot dot-logic" />
          Lógica
        </div>
        {nodeLibrary.logic.map((n, i) => (
          <div key={i} className="library-item">
            <span className="item-icon">{n.icon}</span>
            <div className="item-text">
              <div className="item-title">{n.title}</div>
              <div className="item-desc">{n.desc}</div>
            </div>
          </div>
        ))}
      </div>
    </aside>
  );
}
