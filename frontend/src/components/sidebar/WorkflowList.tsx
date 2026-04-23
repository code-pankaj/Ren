import { useEffect, useState } from 'react'
import { workflowApi } from '../../lib/api'
import { useWorkflowStore } from '../../state/workflowStore'

type WorkflowEntry = {
  id: string
  name: string
  description: string
  nodes: unknown[]
  edges: unknown[]
  status: string
  updatedAt: string
}

/**
 * Sidebar listing all user workflows with create, select, and delete.
 */
export function WorkflowList() {
  const { workflows, setWorkflows, currentWorkflow, setCurrentWorkflow } = useWorkflowStore()
  const [loading, setLoading] = useState(false)
  const [creating, setCreating] = useState(false)
  const [newName, setNewName] = useState('')

  useEffect(() => {
    loadWorkflows()
  }, [])

  const loadWorkflows = async () => {
    setLoading(true)
    try {
      const data = await workflowApi.list()
      setWorkflows(data.map((w: WorkflowEntry) => ({
        id: w.id,
        name: w.name,
        description: w.description || '',
      })))
    } catch (err) {
      console.error('Failed to load workflows', err)
    } finally {
      setLoading(false)
    }
  }

  const selectWorkflow = async (id: string) => {
    try {
      const data: WorkflowEntry = await workflowApi.get(id)
      setCurrentWorkflow(
        { id: data.id, name: data.name, description: data.description || '' },
        data.nodes as never[],
        data.edges as never[]
      )
    } catch (err) {
      console.error('Failed to load workflow', err)
    }
  }

  const createWorkflow = async () => {
    if (!newName.trim()) return
    try {
      const data = await workflowApi.create({ name: newName.trim() })
      setCreating(false)
      setNewName('')
      await loadWorkflows()
      selectWorkflow(data.id)
    } catch (err) {
      console.error('Failed to create workflow', err)
    }
  }

  const deleteWorkflow = async (id: string, e: React.MouseEvent) => {
    e.stopPropagation()
    if (!confirm('Delete this workflow?')) return
    try {
      await workflowApi.delete(id)
      if (currentWorkflow?.id === id) {
        setCurrentWorkflow(null)
      }
      loadWorkflows()
    } catch (err) {
      console.error('Failed to delete workflow', err)
    }
  }

  return (
    <div className="sketch-card p-4 animate-fade-in">
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-hand text-xl font-semibold" style={{ color: '#3c3836' }}>
          📋 Workflows
        </h3>
        <button
          onClick={() => setCreating(!creating)}
          className="font-hand text-sm font-semibold px-3 py-1 rounded-lg transition-colors"
          style={{
            border: '2px solid #83a598',
            color: '#3c3836',
            backgroundColor: creating ? '#b8d4c8' : 'transparent',
          }}
        >
          {creating ? '✕' : '+ New'}
        </button>
      </div>

      {creating && (
        <div className="mb-3 animate-fade-in">
          <input
            type="text"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && createWorkflow()}
            placeholder="Workflow name..."
            autoFocus
            className="w-full px-3 py-2 font-ui text-sm rounded-lg mb-2 focus:outline-none"
            style={{
              border: '2px solid #928374',
              backgroundColor: '#fdf6e3',
              color: '#3c3836',
            }}
          />
          <button
            onClick={createWorkflow}
            className="w-full font-hand text-sm font-semibold py-2 rounded-lg transition-colors"
            style={{
              border: '2px solid #b8bb26',
              color: '#3c3836',
              backgroundColor: '#d5e8a0',
            }}
          >
            Create ✓
          </button>
        </div>
      )}

      {loading ? (
        <p className="font-ui text-xs text-center py-4" style={{ color: '#928374' }}>
          Loading...
        </p>
      ) : workflows.length === 0 ? (
        <p className="font-ui text-xs text-center py-4" style={{ color: '#928374' }}>
          No workflows yet. Create one!
        </p>
      ) : (
        <div className="space-y-1.5">
          {workflows.map((wf) => (
            <div
              key={wf.id}
              onClick={() => selectWorkflow(wf.id)}
              className="group flex items-center justify-between px-3 py-2.5 rounded-lg cursor-pointer transition-all"
              style={{
                border: currentWorkflow?.id === wf.id ? '2px solid #83a598' : '2px solid transparent',
                backgroundColor: currentWorkflow?.id === wf.id ? '#b8d4c830' : 'transparent',
              }}
            >
              <span className="font-hand text-base font-semibold" style={{ color: '#3c3836' }}>
                {wf.name}
              </span>
              <button
                onClick={(e) => deleteWorkflow(wf.id, e)}
                className="opacity-0 group-hover:opacity-100 font-hand text-xs px-1.5 py-0.5 rounded transition-opacity"
                style={{ color: '#fb4934' }}
              >
                🗑
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
