package com.ren.backend.model;

import java.time.Instant;
import java.util.ArrayList;
import java.util.List;

import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.index.Indexed;
import org.springframework.data.mongodb.core.mapping.Document;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * Represents a single execution run of a workflow.
 */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Document(collection = "executions")
public class Execution {
    @Id
    private String id;

    @Indexed
    private String workflowId;

    private String userId;

    @Builder.Default
    private ExecutionStatus status = ExecutionStatus.PENDING;

    @Builder.Default
    private List<NodeExecutionLog> logs = new ArrayList<>();

    @CreatedDate
    private Instant startedAt;

    private Instant completedAt;
}
