# ADR 0003: Compose services stay on a private network

**Date**: 2026-11-27  
**Status**: accepted  
**Deciders**: OpenPTI maintainers

## Context

PostgreSQL, Redis, and future local AI services contain or process sensitive data. Publishing their ports to the host would broaden access without a need for browser clients.

## Decision

Keep infrastructure services on the Compose network with no host port mappings. Bind development web and API ports to loopback. Require a separately designed TLS/VPN front door for remote deployment.

## Alternatives considered

### Publish all service ports
- **Pros**: direct host debugging.
- **Cons**: accidental exposure and bypass of application authorization.
- **Why not**: debugging can use `docker compose exec`.

### Publish the application on all host interfaces
- **Pros**: convenient LAN access.
- **Cons**: creates a public exposure path without TLS or deployment-specific controls.
- **Why not**: remote access must be explicitly configured by operators.

## Consequences

### Positive
- Database and cache are not directly exposed on the host.
- Default web/API access is local to the machine.

### Negative
- Access from another machine requires an operator-configured reverse proxy or VPN setup.

### Risks
- Loopback binding and private service networking do not replace production TLS, firewall, identity, or backup controls.
