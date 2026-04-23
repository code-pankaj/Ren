import { useCallback, useRef, type DragEvent } from 'react'
import ReactFlow, {
  Background,
  BackgroundVariant,
  Controls,
  MiniMap,
  type ReactFlowInstance,
} from 'reactflow'
import { useWorkflowStore } from '../../state/workflowStore'
import { StartNode } from './StartNode'
import { ActionNode } from './ActionNode'
import { ConditionNode } from './ConditionNode'
import { TriggerNode } from './TriggerNode'

const nodeTypes = {
  startNode: StartNode,
  actionNode: ActionNode,
  conditionNode: ConditionNode,
  triggerNode: TriggerNode,
}

let nodeIdCounter = 0

/**
 * Main React Flow canvas for the workflow builder.
 * Supports drag-and-drop from the palette, click-to-configure, zoom & pan.
 */
export function WorkflowCanvas() {
  const reactFlowWrapper = useRef<HTMLDivElement>(null)
  const reactFlowInstance = useRef<ReactFlowInstance | null>(null)

  const {
    nodes,
    edges,
    onNodesChange,
    onEdgesChange,
    onConnect,
    addNode,
    setSelectedNodeId,
  } = useWorkflowStore()

  const onInit = useCallback((instance: ReactFlowInstance) => {
    reactFlowInstance.current = instance
  }, [])

  const onNodeClick = useCallback((_: React.MouseEvent, node: { id: string }) => {
    setSelectedNodeId(node.id)
  }, [setSelectedNodeId])

  const onPaneClick = useCallback(() => {
    setSelectedNodeId(null)
  }, [setSelectedNodeId])

  const onDragOver = useCallback((event: DragEvent) => {
    event.preventDefault()
    event.dataTransfer.dropEffect = 'move'
  }, [])

  const onDrop = useCallback(
    (event: DragEvent) => {
      event.preventDefault()

      const data = event.dataTransfer.getData('application/ren-node')
      if (!data) return

      const template = JSON.parse(data) as {
        type: string
        nodeType: string
        label: string
      }

      const bounds = reactFlowWrapper.current?.getBoundingClientRect()
      const instance = reactFlowInstance.current
      if (!bounds || !instance) return

      const position = instance.project({
        x: event.clientX - bounds.left,
        y: event.clientY - bounds.top,
      })

      const newNode = {
        id: `${template.nodeType.toLowerCase()}_${++nodeIdCounter}_${Date.now()}`,
        type: template.type,
        position,
        data: {
          label: template.label,
          nodeType: template.nodeType,
          config: {},
        },
      }

      addNode(newNode)
    },
    [addNode]
  )

  return (
    <div ref={reactFlowWrapper} style={{ width: '100%', height: '100%' }}>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onInit={onInit}
        onNodeClick={onNodeClick}
        onPaneClick={onPaneClick}
        onDragOver={onDragOver}
        onDrop={onDrop}
        nodeTypes={nodeTypes}
        fitView
        snapToGrid
        snapGrid={[16, 16]}
        defaultEdgeOptions={{
          animated: true,
          style: { strokeWidth: 2, stroke: '#928374' },
        }}
        proOptions={{ hideAttribution: true }}
      >
        <Background
          variant={BackgroundVariant.Dots}
          gap={24}
          size={1.5}
          color="#c8b89a"
        />
        <Controls />
        <MiniMap
          nodeColor={(node) => {
            switch (node.type) {
              case 'startNode': return '#d5e8a0'
              case 'actionNode': return '#fdd8a5'
              case 'conditionNode': return '#fef3c7'
              case 'triggerNode': return '#b8d4c8'
              default: return '#f5ead0'
            }
          }}
          maskColor="rgba(253, 246, 227, 0.7)"
        />
      </ReactFlow>
    </div>
  )
}
