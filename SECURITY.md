# Security Policy

## Reporting a vulnerability

Please **do not** open a public GitHub issue for security vulnerabilities.

Report vulnerabilities by emailing **lucas.germano@gmail.com** with:

- A description of the vulnerability
- Steps to reproduce
- Potential impact
- Any suggested fix (optional)

You will receive a response within 72 hours. Once confirmed, a fix will be prioritised and a patched release published. You will be credited in the release notes unless you prefer to remain anonymous.

## Supported versions

Only the latest release receives security fixes.

## Hardening recommendations for self-hosters

- Generate a strong `JWT_SECRET`: `openssl rand -hex 64`
- Never expose MySQL port 3306 publicly — keep it internal to Docker
- Use Caddy (included) or another reverse proxy for TLS termination
- Set `ALLOWED_ORIGINS` to your exact frontend domain
- Rotate `JWT_SECRET` if you suspect it has been compromised (this invalidates all active sessions)
