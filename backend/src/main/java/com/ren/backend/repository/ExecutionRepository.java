package com.ren.backend.repository;

import java.util.List;

import org.springframework.data.mongodb.repository.MongoRepository;

import com.ren.backend.model.Execution;

public interface ExecutionRepository extends MongoRepository<Execution, String> {
    List<Execution> findByWorkflowIdOrderByStartedAtDesc(String workflowId);
}
