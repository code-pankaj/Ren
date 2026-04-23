import { memo } from 'react'
import { Handle, Position, type NodeProps } from 'reactflow'
import { SketchRect } from './SketchShapes'
import { useWorkflowStore } from '../../state/workflowStore'

const WIDTH = 180
const HEIGHT = 70

const TRIGGER_ICONS: Record<string, string> = {
  TRIGGER_MANUAL: '👆',
  TRIGGER_SCHEDULED: '⏰',
  TRIGGER_WEBHOOK: '🔗',
}

/**
 * Trigger Node – hand-drawn rectangle for different trigger types
 */
function TriggerNodeComponent({ id, data }: NodeProps) {
  const status = useWorkflowStore((s) => s.nodeStatuses[id] || 'idle')
  const selectedId = useWorkflowStore((s) => s.selectedNodeId)
  const isSelected = selectedId === id

  const nodeType = (data.nodeType as string) || 'TRIGGER_MANUAL'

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
      <SketchRect width={WIDTH} height={HEIGHT} color={borderColor} fill="#b8d4c8" seed={id.charCodeAt(0) * 5} />
      <div className="relative z-10 text-center px-4">
        <div className="flex items-center justify-center gap-1.5">
          <span className="text-sm">{TRIGGER_ICONS[nodeType] || '⚡'}</span>
          <span className="font-hand text-lg font-semibold" style={{ color: '#3c3836' }}>
            {data.label || 'Trigger'}
          </span>
        </div>
        <div className="font-ui text-[10px]" style={{ color: '#665c54' }}>
          {nodeType.replace('TRIGGER_', '').toLowerCase()}
        </div>
      </div>
      <Handle type="source" position={Position.Bottom} />
    </div>
  )
}

export const TriggerNode = memo(TriggerNodeComponent)
