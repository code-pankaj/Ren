import { useEffect, useRef } from 'react'
import { Client } from '@stomp/stompjs'
import { useWorkflowStore, type NodeExecutionStatus } from '../state/workflowStore'
import { env } from '../lib/env'

type NodeStatusEvent = {
  executionId: string
  workflowId: string
  nodeId: string
  status: 'PENDING' | 'RUNNING' | 'SUCCESS' | 'FAILED'
  message: string
}

/**
 * Hook that connects to the WebSocket endpoint and updates node execution statuses
 * in real-time during workflow execution.
 *
 * Uses native WebSocket (no SockJS) via @stomp/stompjs v7.
 */
export function useExecutionSocket(workflowId: string | null) {
  const clientRef = useRef<Client | null>(null)
  const setNodeStatus = useWorkflowStore((s) => s.setNodeStatus)

  useEffect(() => {
    if (!workflowId) return

    // Build WebSocket URL: convert http(s) to ws(s)
    const base = env.apiBaseUrl || window.location.origin
    const wsUrl = base.replace(/^http/, 'ws') + '/ws/websocket'

    const client = new Client({
      brokerURL: wsUrl,
      reconnectDelay: 5000,
      onConnect: () => {
        client.subscribe(`/topic/execution/${workflowId}`, (message) => {
          const event: NodeStatusEvent = JSON.parse(message.body)
          const statusMap: Record<string, NodeExecutionStatus> = {
            RUNNING: 'running',
            SUCCESS: 'success',
            FAILED: 'failed',
          }
          const mapped = statusMap[event.status] || 'idle'
          setNodeStatus(event.nodeId, mapped)
        })
      },
      onStompError: (frame) => {
        console.error('STOMP error:', frame.headers['message'])
      },
    })

    client.activate()
    clientRef.current = client

    return () => {
      client.deactivate()
    }
  }, [workflowId, setNodeStatus])
}
