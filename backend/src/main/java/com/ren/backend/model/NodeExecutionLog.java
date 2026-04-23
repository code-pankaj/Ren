package com.ren.backend.model;

import java.time.Instant;
import java.util.HashMap;
import java.util.Map;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * Log entry for a single node's execution within a workflow run.
 */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class NodeExecutionLog {
    private String nodeId;
    private String nodeLabel;
    private NodeType nodeType;
    private ExecutionStatus status;
    private String message;

    @Builder.Default
    private Map<String, Object> outputData = new HashMap<>();

    private Instant startedAt;
    private Instant completedAt;
}
