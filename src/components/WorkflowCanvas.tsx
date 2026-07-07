import { useCallback, useMemo } from 'react';
import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  BackgroundVariant,
  useNodesState,
  useEdgesState,
} from '@xyflow/react';
import type { Node, NodeTypes } from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { initialNodes, initialEdges } from '../data/mockData';
import TriggerNode from './TriggerNode';
import ActionNode from './ActionNode';
import WaitNode from './WaitNode';
import ConditionNode from './ConditionNode';
import FinalNode from './FinalNode';

const nodeTypes: NodeTypes = {
  trigger: TriggerNode,
  action: ActionNode,
  wait: WaitNode,
  condition: ConditionNode,
  end: FinalNode,
};

type Props = { onNodeSelect: (node: Node | null) => void };

export default function WorkflowCanvas({ onNodeSelect }: Props) {
  const [nodes, , onNodesChange] = useNodesState(initialNodes);
  const [edges, , onEdgesChange] = useEdgesState(initialEdges);

  const onNodeClick = useCallback(
    (_: React.MouseEvent, node: Node) => {
      onNodeSelect(node);
    },
    [onNodeSelect]
  );

  const onPaneClick = useCallback(() => {
    onNodeSelect(null);
  }, [onNodeSelect]);

  const defaultEdgeOptions = useMemo(() => ({
    style: { stroke: '#94a3b8', strokeWidth: 2 },
    type: 'smoothstep',
  }), []);

  return (
    <div className="canvas-container">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onNodeClick={onNodeClick}
        onPaneClick={onPaneClick}
        nodeTypes={nodeTypes}
        defaultEdgeOptions={defaultEdgeOptions}
        fitView
        fitViewOptions={{ padding: 0.3 }}
        minZoom={0.3}
        maxZoom={1.5}
        panOnDrag
        selectNodesOnDrag={false}
      >
        <Background variant={BackgroundVariant.Dots} gap={24} size={1} color="#e2e8f0" />
        <Controls showInteractive={false} className="flow-controls" />
        <MiniMap
          nodeStrokeWidth={2}
          nodeColor={(n) => {
            const map: Record<string, string> = {
              trigger: '#10b981',
              action: '#6366f1',
              wait: '#f59e0b',
              condition: '#8b5cf6',
              end: '#94a3b8',
            };
            return map[n.type!] || '#94a3b8';
          }}
          style={{ border: '1px solid #e2e8f0', borderRadius: 8 }}
          className="flow-minimap"
        />
      </ReactFlow>
    </div>
  );
}
