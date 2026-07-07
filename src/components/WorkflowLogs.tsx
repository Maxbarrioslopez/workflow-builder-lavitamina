import { mockLogs } from '../data/mockData';

const statusColors: Record<string, string> = {
  OK: '#10b981',
  '⏳': '#f59e0b',
};

export default function WorkflowLogs() {
  return (
    <div className="logs-table-wrapper">
      <table className="logs-table">
        <thead>
          <tr>
            <th>Fecha</th>
            <th>Evento</th>
            <th>Resultado</th>
            <th>Duración</th>
            <th>Estado</th>
          </tr>
        </thead>
        <tbody>
          {mockLogs.map((log, i) => (
            <tr key={i}>
              <td className="log-date">{log.date}</td>
              <td>{log.event}</td>
              <td>{log.result}</td>
              <td className="log-duration">{log.duration}</td>
              <td>
                <span
                  className="log-status"
                  style={{ color: statusColors[log.status] || '#64748b' }}
                >
                  {log.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
