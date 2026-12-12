# Prajwal's QA Automation Lab

A hands-on repository for QA and test automation projects covering performance testing, UI automation, and supporting tooling. Each project is self-contained with its own configuration, test assets, and documentation.

## Projects

| Project | Status | Summary |
|---|---|---|
| [jmeter-docker](jmeter-docker/) | Active | Dockerized Apache JMeter 5.6.3 performance testing setup with environment-driven configuration and automated HTML reporting |
| `playwright-tests` | Coming soon | End-to-end UI and API automation suite with Playwright |

### Project Highlights: `jmeter-docker`

- **Containerized Execution:** Runs Apache JMeter 5.6.3 inside Docker (via Docker Compose) without requiring local Java or JMeter installations.
- **Environment-Driven Configuration:** Keeps `.jmx` test plans fixed while controlling target host, protocol, threads, ramp-up, and duration through `jmeter.env` or custom env files.
- **Included Test Plans:** Provides a time-based load test (`Loadrun-1.jmx`) and a reusable loop-based template (`sample.jmx`).
- **Automated Reporting:** Captures raw `.jtl` metrics and generates visual HTML dashboard reports under `results/`.
- **Clean Workspace Mounting:** Maps local `tests/`, `data/`, and `results/` folders directly into the container for easy reuse and persistent outputs.

## Getting started

Open any project folder and follow its own `README.md` (for example, [jmeter-docker/README.md](jmeter-docker/README.md)) for prerequisites and usage instructions.

## License

MIT. See [LICENSE](LICENSE).
