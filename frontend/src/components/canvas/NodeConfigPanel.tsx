import { useWorkflowStore } from '../../state/workflowStore'

/**
 * Side panel for configuring the selected node's properties.
 * Shows dynamic fields based on node type.
 */
export function NodeConfigPanel() {
  const { nodes, setNodes, selectedNodeId, setSelectedNodeId } = useWorkflowStore()
  const selectedNode = nodes.find((n) => n.id === selectedNodeId)

  if (!selectedNode) {
    return (
      <div className="sketch-card p-4 animate-fade-in">
        <h3 className="font-hand text-xl font-semibold mb-2" style={{ color: '#3c3836' }}>
          🔧 Node Config
        </h3>
        <p className="font-ui text-xs" style={{ color: '#928374' }}>
          Click on a node to configure it
        </p>
      </div>
    )
  }

  const nodeType = (selectedNode.data.nodeType as string) || 'START'

  const updateNodeData = (key: string, value: string) => {
    setNodes(
      nodes.map((n) => {
        if (n.id !== selectedNodeId) return n
        return {
          ...n,
          data: {
            ...n.data,
            config: { ...(n.data.config as Record<string, string> || {}), [key]: value },
          },
        }
      })
    )
  }

  const updateLabel = (label: string) => {
    setNodes(
      nodes.map((n) => {
        if (n.id !== selectedNodeId) return n
        return { ...n, data: { ...n.data, label } }
      })
    )
  }

  const config = (selectedNode.data.config as Record<string, string>) || {}

  return (
    <div className="sketch-card p-4 animate-slide-in">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-hand text-xl font-semibold" style={{ color: '#3c3836' }}>
          🔧 Configure
        </h3>
        <button
          onClick={() => setSelectedNodeId(null)}
          className="font-hand text-sm px-2 py-1 rounded-lg hover:bg-gray-100 transition-colors"
          style={{ color: '#928374' }}
        >
          ✕
        </button>
      </div>

      <div className="space-y-3">
        {/* Label */}
        <FieldGroup label="Label">
          <SketchInput
            value={selectedNode.data.label as string || ''}
            onChange={(v) => updateLabel(v)}
            placeholder="Node name..."
          />
        </FieldGroup>

        {/* Type badge */}
        <div className="flex items-center gap-2">
          <span className="font-ui text-xs font-medium px-2 py-1 rounded-md"
            style={{ backgroundColor: '#f5ead0', color: '#665c54' }}>
            {nodeType}
          </span>
        </div>

        {/* Type-specific fields */}
        {(nodeType === 'ACTION_LOG') && (
          <FieldGroup label="Message">
            <SketchInput
              value={config.message || ''}
              onChange={(v) => updateNodeData('message', v)}
              placeholder="Log message..."
            />
          </FieldGroup>
        )}

        {(nodeType === 'ACTION_API') && (
          <>
            <FieldGroup label="URL">
              <SketchInput
                value={config.url || ''}
                onChange={(v) => updateNodeData('url', v)}
                placeholder="https://api.example.com"
              />
            </FieldGroup>
            <FieldGroup label="Method">
              <SketchSelect
                value={config.method || 'GET'}
                onChange={(v) => updateNodeData('method', v)}
                options={['GET', 'POST', 'PUT', 'DELETE']}
              />
            </FieldGroup>
          </>
        )}

        {(nodeType === 'ACTION_EMAIL') && (
          <>
            <FieldGroup label="To">
              <SketchInput
                value={config.to || ''}
                onChange={(v) => updateNodeData('to', v)}
                placeholder="recipient@example.com"
              />
            </FieldGroup>
            <FieldGroup label="Subject">
              <SketchInput
                value={config.subject || ''}
                onChange={(v) => updateNodeData('subject', v)}
                placeholder="Email subject..."
              />
            </FieldGroup>
            <FieldGroup label="Message">
              <SketchTextarea
                value={config.body || ''}
                onChange={(v) => updateNodeData('body', v)}
                placeholder="Write your email message here..."
              />
            </FieldGroup>
            <FieldGroup label="From (optional)">
              <SketchInput
                value={config.from || ''}
                onChange={(v) => updateNodeData('from', v)}
                placeholder="your@gmail.com (leave empty for default)"
              />
            </FieldGroup>
          </>
        )}

        {(nodeType === 'CONDITION') && (
          <>
            <FieldGroup label="Field">
              <SketchInput
                value={config.field || ''}
                onChange={(v) => updateNodeData('field', v)}
                placeholder="Variable name..."
              />
            </FieldGroup>
            <FieldGroup label="Operator">
              <SketchSelect
                value={config.operator || 'equals'}
                onChange={(v) => updateNodeData('operator', v)}
                options={['equals', 'not_equals', 'greater_than', 'less_than', 'contains']}
              />
            </FieldGroup>
            <FieldGroup label="Value">
              <SketchInput
                value={config.value || ''}
                onChange={(v) => updateNodeData('value', v)}
                placeholder="Expected value..."
              />
            </FieldGroup>
          </>
        )}

        {(nodeType === 'TRIGGER_SCHEDULED') && (
          <FieldGroup label="Cron Expression">
            <SketchInput
              value={config.cron || ''}
              onChange={(v) => updateNodeData('cron', v)}
              placeholder="0 0 9 * * ? (every day 9am)"
            />
          </FieldGroup>
        )}

        {(nodeType === 'TRIGGER_WEBHOOK') && (
          <FieldGroup label="Webhook Path">
            <SketchInput
              value={config.path || ''}
              onChange={(v) => updateNodeData('path', v)}
              placeholder="/hook/my-workflow"
            />
          </FieldGroup>
        )}

        {/* Delete node */}
        <button
          onClick={() => {
            setNodes(nodes.filter((n) => n.id !== selectedNodeId))
            setSelectedNodeId(null)
          }}
          className="w-full mt-4 font-hand text-base font-semibold py-2 rounded-lg transition-colors"
          style={{
            border: '2px solid #fb4934',
            color: '#fb4934',
            backgroundColor: '#f4c2be30',
          }}
        >
          🗑 Delete Node
        </button>
      </div>
    </div>
  )
}

// ─── Reusable sketch-styled form components ───

function FieldGroup({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="block font-hand text-sm font-semibold mb-1" style={{ color: '#665c54' }}>
        {label}
      </label>
      {children}
    </div>
  )
}

function SketchInput({ value, onChange, placeholder }: {
  value: string; onChange: (v: string) => void; placeholder?: string
}) {
  return (
    <input
      type="text"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className="w-full px-3 py-2 font-ui text-sm rounded-lg transition-colors focus:outline-none"
      style={{
        border: '2px solid #928374',
        backgroundColor: '#fdf6e3',
        color: '#3c3836',
      }}
    />
  )
}

function SketchSelect({ value, onChange, options }: {
  value: string; onChange: (v: string) => void; options: string[]
}) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full px-3 py-2 font-ui text-sm rounded-lg transition-colors focus:outline-none"
      style={{
        border: '2px solid #928374',
        backgroundColor: '#fdf6e3',
        color: '#3c3836',
      }}
    >
      {options.map((opt) => (
        <option key={opt} value={opt}>
          {opt.replace(/_/g, ' ')}
        </option>
      ))}
    </select>
  )
}

function SketchTextarea({ value, onChange, placeholder }: {
  value: string; onChange: (v: string) => void; placeholder?: string
}) {
  return (
    <textarea
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      rows={4}
      className="w-full px-3 py-2 font-ui text-sm rounded-lg transition-colors focus:outline-none resize-y"
      style={{
        border: '2px solid #928374',
        backgroundColor: '#fdf6e3',
        color: '#3c3836',
        minHeight: '80px',
      }}
    />
  )
}
