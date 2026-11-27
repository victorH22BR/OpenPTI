# OpenPTI architecture

This directory records the initial architecture and operating boundaries. The repository is at the foundation stage; clinical workflows, authentication, and patient data models are not implemented yet.

## Decisions

- [ADR 0001: Modular monolith for the initial application](0001-modular-monolith.md)
- [ADR 0002: PostgreSQL with pgvector as the primary data store](0002-postgresql-pgvector.md)
- [ADR 0003: Compose services stay on a private network](0003-private-compose-network.md)

## Initial component map

```text
Browser → React/Vite web → FastAPI API → PostgreSQL (pgvector)
                                      └→ Redis (reserved for background jobs)
```

The API owns validation and business rules. Alembic owns schema changes; application startup does not create tables. Redis is provisioned but has no worker consumer until a later phase. Compose publishes only the web and API ports on loopback; data services have no host ports.

## Risks and open decisions

- Production TLS termination, identity/session design, backup encryption, key management, and operational procedures require deployment-specific decisions before clinical use.
- The first migration establishes an empty schema baseline. Domain migrations belong to later phases.
- Pin container image digests and lock Python and JavaScript dependency resolution before publishing a production deployment. Current image tags are version-pinned but not digest-pinned.
- PostgreSQL health and API health do not demonstrate backup restorability, access control, or clinical safety.
