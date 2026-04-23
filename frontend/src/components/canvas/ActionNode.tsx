import { memo } from 'react'
import { Handle, Position, type NodeProps } from 'reactflow'
import { SketchRect } from './SketchShapes'
import { useWorkflowStore } from '../../state/workflowStore'

const WIDTH = 200
const HEIGHT = 80

const TYPE_ICONS: Record<string, string> = {
  ACTION_LOG: '📝',
  ACTION_API: '🌐',
  ACTION_EMAIL: '✉️',
}

const TYPE_COLORS: Record<string, string> = {
  ACTION_LOG: '#fdd8a5',
  ACTION_API: '#b8d4c8',
  ACTION_EMAIL: '#e0d2e8',
}

/**
 * Action Node – rendered as a hand-drawn rectangle with type-specific styling
 */
function ActionNodeComponent({ id, data }: NodeProps) {
  const status = useWorkflowStore((s) => s.nodeStatuses[id] || 'idle')
  const selectedId = useWorkflowStore((s) => s.selectedNodeId)
  const isSelected = selectedId === id

  const nodeType = (data.nodeType as string) || 'ACTION_LOG'

  const borderColor = status === 'running' ? '#fabd2f'
    : status === 'success' ? '#b8bb26'
    : status === 'failed' ? '#fb4934'
    : isSelected ? '#83a598' : '#928374'

  const fillColor = TYPE_COLORS[nodeType] || '#fdd8a5'

  const statusClass = status === 'running' ? 'animate-pulse'
    : status === 'success' ? 'animate-pulse-success'
    : status === 'failed' ? 'animate-shake' : ''

  return (
    <div
      className={`relative flex items-center justify-center cursor-pointer ${statusClass}`}
      style={{ width: WIDTH, height: HEIGHT }}
    >
      <SketchRect width={WIDTH} height={HEIGHT} color={borderColor} fill={fillColor} seed={id.charCodeAt(0) * 7} />
      <div className="relative z-10 text-center px-4">
        <div className="flex items-center justify-center gap-1.5 mb-1">
          <span className="text-base">{TYPE_ICONS[nodeType] || '⚡'}</span>
          <span className="font-hand text-lg font-semibold" style={{ color: '#3c3836' }}>
            {data.label || 'Action'}
          </span>
        </div>
        <div className="font-ui text-[10px]" style={{ color: '#665c54' }}>
          {nodeType.replace('ACTION_', '').toLowerCase()}
        </div>
      </div>
      <Handle type="target" position={Position.Top} />
      <Handle type="source" position={Position.Bottom} />
    </div>
  )
}

export const ActionNode = memo(ActionNodeComponent)
