# ADR 0001: Modular monolith for the initial application

**Date**: 2026-11-27  
**Status**: accepted  
**Deciders**: OpenPTI maintainers

## Context

OpenPTI is an early-stage self-hosted product with a small initial team and a broad future domain. Splitting deployment into microservices now would add operational and security boundaries before independent scaling needs are known.

## Decision

Start with one FastAPI application organized into explicit modules, a separate React application, and Compose-managed infrastructure. Background workers may be added as separate processes when ingestion or reporting is implemented.

## Alternatives considered

### Microservices from the start
- **Pros**: independent deployment and scaling.
- **Cons**: distributed transactions, more network surfaces, and higher operational burden.
- **Why not**: no independent scaling requirement exists yet.

### Single full-stack application
- **Pros**: fewer runtime components.
- **Cons**: weak separation of frontend and API tooling and release boundaries.
- **Why not**: the requested stack calls for React and FastAPI.

## Consequences

### Positive
- One API deployment boundary keeps early operations understandable.
- Modules can be extracted later if independent scaling becomes necessary.

### Negative
- API modules share a process and release cycle.

### Risks
- Keep route handlers thin and module boundaries explicit to limit coupling.
