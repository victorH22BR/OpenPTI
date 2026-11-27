# ADR 0002: PostgreSQL with pgvector as the primary data store

**Date**: 2026-11-27  
**Status**: accepted  
**Deciders**: OpenPTI maintainers

## Context

The platform needs a durable relational store for organizational records and may later need vector retrieval. Separate stores would add backup, authorization, and operations work.

## Decision

Use PostgreSQL with the pgvector extension image as the primary database. Manage schema changes exclusively through Alembic migrations.

## Alternatives considered

### PostgreSQL plus a separate vector database
- **Pros**: dedicated vector scaling options.
- **Cons**: duplicated operations and authorization concerns.
- **Why not**: no measured workload requires a second database.

### Create schema automatically at application startup
- **Pros**: convenient for a throwaway demo.
- **Cons**: unsafe and difficult to review for durable deployments.
- **Why not**: migrations provide explicit, reviewable schema evolution.

## Consequences

### Positive
- Relational and future vector data share backup and access boundaries.
- Schema changes are versioned.

### Negative
- Vector workload may eventually need tuning or a separate service.

### Risks
- Keep pgvector compatibility aligned with the chosen PostgreSQL image and verify migration behavior in deployment CI.
