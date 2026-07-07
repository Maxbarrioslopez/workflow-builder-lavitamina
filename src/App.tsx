import { useState } from 'react';
import type { Node } from '@xyflow/react';
import WorkflowHeader from './components/WorkflowHeader';
import NodeLibrary from './components/NodeLibrary';
import WorkflowCanvas from './components/WorkflowCanvas';
import ConfigPanel from './components/ConfigPanel';
import BottomTabs from './components/BottomTabs';
import './styles.css';

export default function App() {
  const [selectedNode, setSelectedNode] = useState<Node | null>(null);

  return (
    <div className="app">
      <WorkflowHeader />
      <div className="main-area">
        <NodeLibrary />
        <WorkflowCanvas onNodeSelect={setSelectedNode} />
        <ConfigPanel selectedNode={selectedNode} />
      </div>
      <BottomTabs />
    </div>
  );
}
