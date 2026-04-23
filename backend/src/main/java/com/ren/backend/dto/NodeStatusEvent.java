package com.ren.backend.dto;

import com.ren.backend.model.ExecutionStatus;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;

/**
 * WebSocket message sent to frontend during workflow execution.
 */
@Data
@Builder
@AllArgsConstructor
public class NodeStatusEvent {
    private String executionId;
    private String workflowId;
    private String nodeId;
    private ExecutionStatus status;
    private String message;
}
