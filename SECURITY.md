# Security policy

## Reporting

Do not file vulnerabilities that include patient information or other sensitive data in public issues. This repository is in early development; use the private security contact configured by the hosting project, or contact maintainers privately through the hosting platform.

## Current security boundary

The initial Compose setup keeps PostgreSQL and Redis off host-published ports and binds web/API ports to loopback. The foundation has no authentication, authorization, patient records, TLS termination, encrypted backup process, or restore validation. It is not suitable for real clinical data or production use.

Security controls are under active development. No legal or regulatory compliance is claimed.
