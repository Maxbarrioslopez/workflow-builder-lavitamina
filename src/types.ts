import type { Node } from '@xyflow/react';

export type WorkflowNodeData = {
  title: string;
  subtitle: string;
  icon: string;
  status: string;
  nodeType: string;
};

export type WorkflowNode = Node<WorkflowNodeData, 'trigger' | 'action' | 'wait' | 'condition' | 'end'>;
