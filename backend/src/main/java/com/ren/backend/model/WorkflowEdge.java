package com.ren.backend.model;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * Represents a directed edge between two nodes in a workflow graph.
 */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class WorkflowEdge {
    private String id;
    private String source;
    private String target;

    /** For conditional nodes: "true" or "false" handle */
    private String sourceHandle;
}
