import { memo } from 'react'
import { Handle, Position, type NodeProps } from 'reactflow'
import { SketchEllipse } from './SketchShapes'
import { useWorkflowStore } from '../../state/workflowStore'

const WIDTH = 140
const HEIGHT = 80

/**
 * Start Node – rendered as a hand-drawn ellipse with a play icon
 */
function StartNodeComponent({ id, data }: NodeProps) {
  const status = useWorkflowStore((s) => s.nodeStatuses[id] || 'idle')
  const selectedId = useWorkflowStore((s) => s.selectedNodeId)
  const isSelected = selectedId === id

  const borderColor = status === 'running' ? '#fabd2f'
    : status === 'success' ? '#b8bb26'
    : status === 'failed' ? '#fb4934'
    : isSelected ? '#83a598' : '#928374'

  const statusClass = status === 'running' ? 'animate-pulse'
    : status === 'success' ? 'animate-pulse-success'
    : status === 'failed' ? 'animate-shake' : ''

  return (
    <div
      className={`relative flex items-center justify-center cursor-pointer ${statusClass}`}
      style={{ width: WIDTH, height: HEIGHT }}
    >
      <SketchEllipse width={WIDTH} height={HEIGHT} color={borderColor} fill="#d5e8a0" seed={42} />
      <div className="relative z-10 text-center">
        <div className="font-hand text-xl font-semibold" style={{ color: '#3c3836' }}>
          {data.label || 'Start'}
        </div>
        <div className="font-ui text-[10px] mt-0.5" style={{ color: '#665c54' }}>
          ▶ trigger
        </div>
      </div>
      <Handle type="source" position={Position.Bottom} />
    </div>
  )
}

export const StartNode = memo(StartNodeComponent)
