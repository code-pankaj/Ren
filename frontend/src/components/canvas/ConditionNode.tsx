import { memo } from 'react'
import { Handle, Position, type NodeProps } from 'reactflow'
import { SketchDiamond } from './SketchShapes'
import { useWorkflowStore } from '../../state/workflowStore'

const SIZE = 120

/**
 * Condition Node – rendered as a hand-drawn diamond shape with true/false outputs
 */
function ConditionNodeComponent({ id, data }: NodeProps) {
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
      style={{ width: SIZE, height: SIZE }}
    >
      <SketchDiamond width={SIZE} height={SIZE} color={borderColor} fill="#fef3c7" seed={id.charCodeAt(0) * 11} />
      <div className="relative z-10 text-center">
        <div className="font-hand text-lg font-semibold" style={{ color: '#3c3836' }}>
          {data.label || 'If?'}
        </div>
        <div className="font-ui text-[9px]" style={{ color: '#665c54' }}>
          condition
        </div>
      </div>
      <Handle type="target" position={Position.Top} />
      <Handle
        type="source"
        position={Position.Right}
        id="true"
        style={{ top: '50%' }}
      />
      <Handle
        type="source"
        position={Position.Bottom}
        id="false"
      />

      {/* Labels for true/false branches */}
      <div className="absolute font-hand text-xs font-semibold" style={{ right: -28, top: '46%', color: '#b8bb26' }}>
        ✓
      </div>
      <div className="absolute font-hand text-xs font-semibold" style={{ bottom: -18, left: '46%', color: '#fb4934' }}>
        ✗
      </div>
    </div>
  )
}

export const ConditionNode = memo(ConditionNodeComponent)
