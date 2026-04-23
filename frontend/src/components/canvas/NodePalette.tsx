import { type DragEvent } from 'react'

type NodeTemplate = {
  type: string
  nodeType: string
  label: string
  icon: string
  color: string
}

const NODE_TEMPLATES: NodeTemplate[] = [
  { type: 'startNode', nodeType: 'START', label: 'Start', icon: '▶', color: '#d5e8a0' },
  { type: 'triggerNode', nodeType: 'TRIGGER_MANUAL', label: 'Manual Trigger', icon: '👆', color: '#b8d4c8' },
  { type: 'triggerNode', nodeType: 'TRIGGER_SCHEDULED', label: 'Scheduled', icon: '⏰', color: '#b8d4c8' },
  { type: 'triggerNode', nodeType: 'TRIGGER_WEBHOOK', label: 'Webhook', icon: '🔗', color: '#b8d4c8' },
  { type: 'actionNode', nodeType: 'ACTION_LOG', label: 'Log', icon: '📝', color: '#fdd8a5' },
  { type: 'actionNode', nodeType: 'ACTION_API', label: 'API Call', icon: '🌐', color: '#b8d4c8' },
  { type: 'actionNode', nodeType: 'ACTION_EMAIL', label: 'Send Email', icon: '✉️', color: '#e0d2e8' },
  { type: 'conditionNode', nodeType: 'CONDITION', label: 'If / Else', icon: '🔀', color: '#fef3c7' },
]

/**
 * Draggable node palette – users drag nodes from here onto the canvas.
 */
export function NodePalette() {
  const onDragStart = (event: DragEvent, template: NodeTemplate) => {
    event.dataTransfer.setData('application/ren-node', JSON.stringify(template))
    event.dataTransfer.effectAllowed = 'move'
  }

  return (
    <div className="sketch-card p-4 animate-fade-in">
      <h3 className="font-hand text-xl font-semibold mb-3" style={{ color: '#3c3836' }}>
        ✏️ Node Palette
      </h3>
      <p className="font-ui text-xs mb-4" style={{ color: '#928374' }}>
        Drag nodes onto the canvas
      </p>
      <div className="space-y-2">
        {NODE_TEMPLATES.map((template) => (
          <div
            key={`${template.type}-${template.nodeType}`}
            draggable
            onDragStart={(e) => onDragStart(e, template)}
            className="flex items-center gap-3 px-3 py-2.5 rounded-lg cursor-grab active:cursor-grabbing transition-all hover:translate-x-1"
            style={{
              border: `2px solid #928374`,
              backgroundColor: template.color,
              boxShadow: '2px 3px 0px rgba(60, 56, 54, 0.08)',
            }}
          >
            <span className="text-base">{template.icon}</span>
            <span className="font-hand text-base font-semibold" style={{ color: '#3c3836' }}>
              {template.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
