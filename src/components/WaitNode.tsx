import { memo } from 'react';
import { Handle, Position } from '@xyflow/react';
import type { NodeProps } from '@xyflow/react';
import type { WorkflowNode } from '../types';

function WaitNode({ data, selected }: NodeProps<WorkflowNode>) {
  return (
    <div className={`node-card node-wait ${selected ? 'node-selected' : ''}`}>
      <Handle type="target" position={Position.Top} className="node-handle" />
      <Handle type="source" position={Position.Bottom} className="node-handle" />
      <div className="node-header">
        <span className="node-icon">{data.icon}</span>
        <span className="node-type-badge type-wait">{data.nodeType}</span>
        <span className={`node-status status-${data.status}`}>{data.status}</span>
      </div>
      <div className="node-body">
        <div className="node-title">{data.title}</div>
        <div className="node-subtitle">{data.subtitle}</div>
      </div>
    </div>
  );
}

export default memo(WaitNode);
