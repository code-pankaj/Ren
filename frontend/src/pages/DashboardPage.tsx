import { useCallback, useState } from 'react'
import { WorkflowCanvas } from '../components/canvas/WorkflowCanvas'
import { NodePalette } from '../components/canvas/NodePalette'
import { NodeConfigPanel } from '../components/canvas/NodeConfigPanel'
import { WorkflowList } from '../components/sidebar/WorkflowList'
import { useWorkflowStore } from '../state/workflowStore'
import { useAuthStore } from '../state/authStore'
import { workflowApi } from '../lib/api'
import { useExecutionSocket } from '../hooks/useExecutionSocket'

/**
 * Main dashboard page – the whiteboard workspace.
 * Left sidebar: workflow list + node palette
 * Center: React Flow canvas
 * Right sidebar: node configuration panel
 */
export function DashboardPage() {
  const { currentWorkflow, nodes, edges, sidebarOpen, toggleSidebar, resetStatuses } = useWorkflowStore()
  const user = useAuthStore((s) => s.user)
  const logout = useAuthStore((s) => s.logout)
  const [saving, setSaving] = useState(false)
  const [executing, setExecuting] = useState(false)

  // Connect WebSocket for live execution updates
  useExecutionSocket(currentWorkflow?.id || null)

  const handleSave = useCallback(async () => {
    if (!currentWorkflow) return
    setSaving(true)
    try {
      await workflowApi.update(currentWorkflow.id, {
        name: currentWorkflow.name,
        description: currentWorkflow.description,
        nodes: nodes.map((n) => ({
          id: n.id,
          type: n.data.nodeType || n.type,
          label: n.data.label,
          position: n.position,
          config: n.data.config || {},
        })),
        edges: edges.map((e) => ({
          id: e.id,
          source: e.source,
          target: e.target,
          sourceHandle: e.sourceHandle,
        })),
      })
    } catch (err) {
      console.error('Failed to save', err)
    } finally {
      setSaving(false)
    }
  }, [currentWorkflow, nodes, edges])

  const handleExecute = useCallback(async () => {
    if (!currentWorkflow) return
    setExecuting(true)
    resetStatuses()
    try {
      await workflowApi.execute(currentWorkflow.id)
    } catch (err) {
      console.error('Failed to execute', err)
    } finally {
      setExecuting(false)
    }
  }, [currentWorkflow, resetStatuses])

  return (
    <div className="flex flex-col h-dvh" style={{ backgroundColor: '#fdf6e3' }}>
      {/* ─── Top Bar ─── */}
      <header
        className="flex items-center justify-between px-5 py-3 shrink-0"
        style={{ borderBottom: '2px solid #928374', backgroundColor: '#f5ead0' }}
      >
        <div className="flex items-center gap-4">
          <button
            onClick={toggleSidebar}
            className="font-hand text-lg px-2 py-1 rounded-lg transition-colors"
            style={{ color: '#3c3836' }}
          >
            ☰
          </button>
          <h1 className="font-hand text-2xl font-bold" style={{ color: '#3c3836' }}>
            Ren ✏️
          </h1>
          {currentWorkflow && (
            <span className="font-hand text-lg" style={{ color: '#665c54' }}>
              / {currentWorkflow.name}
            </span>
          )}
        </div>

        <div className="flex items-center gap-3">
          {currentWorkflow && (
            <>
              <button
                onClick={handleSave}
                disabled={saving}
                className="font-hand text-sm font-semibold px-4 py-2 rounded-lg transition-all hover:translate-y-[-1px]"
                style={{
                  border: '2px solid #83a598',
                  backgroundColor: '#b8d4c8',
                  color: '#3c3836',
                  boxShadow: '2px 3px 0px rgba(60, 56, 54, 0.08)',
                  opacity: saving ? 0.7 : 1,
                }}
              >
                {saving ? '💾 Saving...' : '💾 Save'}
              </button>

              <button
                onClick={handleExecute}
                disabled={executing}
                className="font-hand text-sm font-semibold px-4 py-2 rounded-lg transition-all hover:translate-y-[-1px]"
                style={{
                  border: '2px solid #b8bb26',
                  backgroundColor: '#d5e8a0',
                  color: '#3c3836',
                  boxShadow: '2px 3px 0px rgba(60, 56, 54, 0.08)',
                  opacity: executing ? 0.7 : 1,
                }}
              >
                {executing ? '⏳ Running...' : '▶ Run'}
              </button>
            </>
          )}

          <div className="flex items-center gap-2 ml-2">
            <span className="font-hand text-sm" style={{ color: '#665c54' }}>
              {user?.displayName}
            </span>
            <button
              onClick={logout}
              className="font-hand text-xs px-2 py-1 rounded-lg transition-colors"
              style={{ color: '#fb4934', border: '1px solid #fb4934' }}
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      {/* ─── Main Content ─── */}
      <div className="flex flex-1 min-h-0">
        {/* Left Sidebar */}
        {sidebarOpen && (
          <aside
            className="w-72 shrink-0 overflow-y-auto p-4 space-y-4 animate-slide-in"
            style={{ borderRight: '2px solid #928374', backgroundColor: '#f5ead0' }}
          >
            <WorkflowList />
            <NodePalette />
          </aside>
        )}

        {/* Canvas */}
        <main className="flex-1 min-w-0 relative">
          {currentWorkflow ? (
            <WorkflowCanvas />
          ) : (
            <div className="flex items-center justify-center h-full">
              <div className="text-center animate-fade-in">
                <div className="font-hand text-6xl mb-4">✏️</div>
                <h2 className="font-hand text-3xl font-semibold mb-2" style={{ color: '#3c3836' }}>
                  Welcome to Ren
                </h2>
                <p className="font-hand text-lg" style={{ color: '#928374' }}>
                  Select or create a workflow to start building
                </p>
              </div>
            </div>
          )}
        </main>

        {/* Right Sidebar – Config Panel */}
        {currentWorkflow && (
          <aside
            className="w-72 shrink-0 overflow-y-auto p-4"
            style={{ borderLeft: '2px solid #928374', backgroundColor: '#f5ead0' }}
          >
            <NodeConfigPanel />
          </aside>
        )}
      </div>
    </div>
  )
}
