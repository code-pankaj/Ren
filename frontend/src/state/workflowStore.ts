import { create } from 'zustand'
import {
  addEdge,
  applyEdgeChanges,
  applyNodeChanges,
  type Connection,
  type Edge,
  type EdgeChange,
  type Node,
  type NodeChange,
} from 'reactflow'

export type NodeExecutionStatus = 'idle' | 'running' | 'success' | 'failed'

type WorkflowMeta = {
  id: string
  name: string
  description: string
}

type WorkflowState = {
  // Current workflow
  currentWorkflow: WorkflowMeta | null
  nodes: Node[]
  edges: Edge[]

  // Workflow list
  workflows: WorkflowMeta[]
  setWorkflows: (workflows: WorkflowMeta[]) => void

  // Canvas operations
  onNodesChange: (changes: NodeChange[]) => void
  onEdgesChange: (changes: EdgeChange[]) => void
  onConnect: (connection: Connection) => void
  setNodes: (nodes: Node[]) => void
  setEdges: (edges: Edge[]) => void
  addNode: (node: Node) => void

  // Workflow operations
  setCurrentWorkflow: (wf: WorkflowMeta | null, nodes?: Node[], edges?: Edge[]) => void

  // Selected node for config panel
  selectedNodeId: string | null
  setSelectedNodeId: (id: string | null) => void

  // Execution status per node
  nodeStatuses: Record<string, NodeExecutionStatus>
  setNodeStatus: (nodeId: string, status: NodeExecutionStatus) => void
  resetStatuses: () => void

  // Sidebar visibility
  sidebarOpen: boolean
  toggleSidebar: () => void
}

export const useWorkflowStore = create<WorkflowState>((set, get) => ({
  currentWorkflow: null,
  nodes: [],
  edges: [],
  workflows: [],
  selectedNodeId: null,
  nodeStatuses: {},
  sidebarOpen: true,

  setWorkflows: (workflows) => set({ workflows }),

  onNodesChange: (changes) => {
    set({ nodes: applyNodeChanges(changes, get().nodes) })
  },
  onEdgesChange: (changes) => {
    set({ edges: applyEdgeChanges(changes, get().edges) })
  },
  onConnect: (connection) => {
    set({ edges: addEdge({ ...connection, animated: true }, get().edges) })
  },
  setNodes: (nodes) => set({ nodes }),
  setEdges: (edges) => set({ edges }),
  addNode: (node) => set({ nodes: [...get().nodes, node] }),

  setCurrentWorkflow: (wf, nodes, edges) => set({
    currentWorkflow: wf,
    nodes: nodes || [],
    edges: edges || [],
    selectedNodeId: null,
    nodeStatuses: {},
  }),

  setSelectedNodeId: (id) => set({ selectedNodeId: id }),

  setNodeStatus: (nodeId, status) => set({
    nodeStatuses: { ...get().nodeStatuses, [nodeId]: status },
  }),
  resetStatuses: () => set({ nodeStatuses: {} }),

  toggleSidebar: () => set({ sidebarOpen: !get().sidebarOpen }),
}))
