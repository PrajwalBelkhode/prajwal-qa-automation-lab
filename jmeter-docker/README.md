# JMeter Load Testing Project

Dockerized Apache JMeter 5.6.3 project for running load tests against JSONPlaceholder and generating HTML reports. The `.jmx` test plans stay fixed; all environment and load settings are supplied from a config file or the command line.

## Quick start

```bash
docker compose build
docker compose run --rm jmeter
```

Then open `results/report-<timestamp>/index.html` in your browser.

The default test is time-based and runs for the duration set in `jmeter.env`.

## Prerequisites

- Docker with Docker Compose v2 (the `docker compose` command, not `docker-compose`)
- On Windows: Docker Desktop must be **running** (WSL 2 backend) before any `docker` command
- Internet access for the first build (base image and JMeter download)

## Directory structure

```text
.
|-- .dockerignore
|-- Dockerfile
|-- docker-compose.yml
|-- entrypoint.sh
|-- jmeter.env
|-- README.md
|-- data/
|   `-- .gitkeep
|-- results/
|   |-- .gitkeep
|   |-- <RUN_ID>.jtl
|   `-- report-<RUN_ID>/
|-- src/
|   `-- screenshots/
|       `-- LoadRun-20261212-175403.png
`-- tests/
    |-- Loadrun-1.jmx
    `-- sample.jmx
```

- `.dockerignore` excludes `results`, `tests`, `data`, `.env`, and `*.jtl` from the Docker build context.
- `Dockerfile` builds the JMeter 5.6.3 image on Eclipse Temurin 17 JRE.
- `docker-compose.yml` defines the `jmeter` service, selects the env file, and mounts `tests/`, `data/`, and `results/`.
- `entrypoint.sh` converts `JMX_*` environment variables to `-J` properties and runs JMeter in non-GUI mode.
- `jmeter.env` contains the default test and JVM settings.
- `README.md` documents setup, configuration, execution, and troubleshooting.
- `data/` holds CSV files or other test data (mounted at `/jmeter/data`; `.gitkeep` keeps the empty folder tracked in Git).
- `results/` stores raw JTL files and generated HTML reports (`.gitkeep` keeps the folder tracked while run outputs are gitignored).
- `src/screenshots/` holds test run screenshots (such as `LoadRun-20261212-175403.png`).
- `tests/Loadrun-1.jmx` sends `GET /todos` requests to JSONPlaceholder. It is time-based: the scheduler is on and loops are infinite, so `JMX_DURATION` decides when the run ends.
- `tests/sample.jmx` sends `GET /` requests to a configurable host, port, and protocol. It is loop-based: `JMX_LOOPS` decides how many iterations run.

## Run tests

Build the image the first time, and again after changing `Dockerfile` or `entrypoint.sh`:

```bash
docker compose build
```

Run the default test (`tests/Loadrun-1.jmx`, settings from `jmeter.env`). This is a one-shot job, so use `run --rm`, which removes the container when it finishes:

```bash
docker compose run --rm jmeter
```

The first lines of output show the run ID and the `-J` properties that were generated:

```text
Run ID : 20261207-143012
Props  : -Jhost=... -Jprotocol=https -Jthreads=5 -Jrampup=10 -Jduration=180
```

Use this `Props` line to confirm your settings were picked up.

`docker compose up --build` also works, but it leaves a stopped container behind and prefixes each log line with the service name.

### Override properties for a single run

Use `-e` with `docker compose run`. Nothing on disk is edited:

```bash
docker compose run --rm -e JMX_THREADS=10 -e JMX_RAMPUP=20 -e JMX_DURATION=300 jmeter
```

> Variables set in your shell (for example `JMX_THREADS=10 docker compose run ...`) are **not** passed into the container. Only `RUN_ID` and `ENV_FILE` are read from the shell. Use `-e` for everything else.

Environment variables prefixed with `JMX_` are lowercased and passed to JMeter as `-J` properties (`JMX_HOST` becomes `-Jhost`, `JMX_THREADS` becomes `-Jthreads`, and so on). Extra arguments after the service name are forwarded to the `jmeter` CLI.

### Set a custom run ID

`RUN_ID` must be unique across runs, because JMeter fails if `results/<RUN_ID>.jtl` already exists or `results/report-<RUN_ID>/` is not empty. If you don't set it, a `YYYYMMDD-HHMMSS` timestamp is used.

- Bash / Git Bash:

  ```bash
  RUN_ID=load-test-1 docker compose run --rm jmeter
  ```
- PowerShell:

  ```powershell
  $env:RUN_ID="load-test-1"; docker compose run --rm jmeter
  ```

### Run a different test file

To run `tests/sample.jmx`, override `TEST_FILE` and `JMX_HOST` (otherwise `jmeter.env` still supplies `JMX_HOST=jsonplaceholder.typicode.com`):

```bash
docker compose run --rm -e TEST_FILE=sample.jmx -e JMX_HOST=example.com -e JMX_LOOPS=5 jmeter
```

### Use a different environment

Keep one env file per environment and select it with `ENV_FILE`:

```bash
cp jmeter.env jmeter-staging.env
ENV_FILE=jmeter-staging.env docker compose run --rm jmeter
```

PowerShell:

```powershell
$env:ENV_FILE="jmeter-staging.env"; docker compose run --rm jmeter
```

Order of precedence (highest wins): `-e` flags, then `RUN_ID` from the shell, then the env file.

## Configuration

Settings read by the entrypoint and compose file:

| Variable      | Default             | Where set | Description                                  |
| ------------- | ------------------- | --------- | -------------------------------------------- |
| `TEST_FILE` | `Loadrun-1.jmx`   | env file  | JMX file under `tests/` (required)         |
| `JVM_ARGS`  | `-Xms512m -Xmx1g` | env file  | JVM heap settings                            |
| `RUN_ID`    | timestamp           | shell     | Name for the `.jtl` file and report folder |
| `ENV_FILE`  | `jmeter.env`      | shell     | Env file to load                             |

JMeter properties (any `JMX_*` variable becomes a `-J` property). Defaults in `jmeter.env` for `tests/Loadrun-1.jmx`:

| Variable         |                          Default | JMeter property | Description                        |
| ---------------- | -------------------------------: | --------------- | ---------------------------------- |
| `JMX_HOST`     | `jsonplaceholder.typicode.com` | `host`        | Target host                        |
| `JMX_PROTOCOL` |                        `https` | `protocol`    | Target protocol                    |
| `JMX_THREADS`  |                            `5` | `threads`     | Concurrent users                   |
| `JMX_RAMPUP`   |                           `10` | `rampup`      | Ramp-up time in seconds            |
| `JMX_DURATION` |                          `180` | `duration`    | Scheduled test duration in seconds |

Additional properties supported by `tests/sample.jmx` (it uses a loop count instead of `duration`):

| Variable      | Default in `sample.jmx` | JMeter property | Description           |
| ------------- | ------------------------: | --------------- | --------------------- |
| `JMX_PORT`  |                   `443` | `port`        | Target port           |
| `JMX_LOOPS` |                     `1` | `loops`       | Iterations per thread |

Rules for env files: no quotes around values and no spaces around `=`.

Please be considerate of JSONPlaceholder, which is a free shared service. Keep loads small, and point `JMX_HOST` at your own service for real load tests.

## Adding a new parameter

1. In the test plan, use `${__P(name,default)}` in the field, for example `${__P(path,/todos)}`.
2. Add `JMX_NAME=value` to `jmeter.env` (the part after `JMX_` is lowercased to match `name`).
3. Run the test. No code change or rebuild is needed.

Important: a field that holds a function or variable must be stored as a `stringProp` in the `.jmx`. If a function sits inside an `intProp` or `longProp` tag, JMeter fails to load the file with `NumberFormatException`. Editing the field in the JMeter GUI saves it correctly.

## Using test data (CSV)

Put CSV files in `data/`. In CSV Data Set Config, use the container path, not a Windows path:

```text
/jmeter/data/users.csv
```

## When to rebuild

| You changed                         | Rebuild needed?               |
| ----------------------------------- | ----------------------------- |
| `jmeter.env`                      | No                            |
| `.jmx` files in `tests/`        | No (mounted as a volume)      |
| `docker-compose.yml`              | No                            |
| `Dockerfile` or `entrypoint.sh` | Yes: `docker compose build` |

To upgrade JMeter, change `JMETER_VERSION` in the `Dockerfile`, update the image tag in `docker-compose.yml` to match, and rebuild.

## Results

Each run creates:

- `results/<RUN_ID>.jtl`: raw test results
- `results/report-<RUN_ID>/`: HTML dashboard

Open `results/report-<RUN_ID>/index.html` in a browser. Docker Compose maps `./results` to `/jmeter/results`, so reports remain after the container exits.

To clean up old results:

```bash
rm -rf results/*
```

Check the path before running this, as there is no undo.

## Result Screenshot

![JMeter-Report](https://github.com/PrajwalBelkhode/prajwal-qa-automation-lab/blob/main/jmeter-docker/src/screenshots/LoadRun-20261212-175403.png)

## Run without Docker Compose

Build the image:

```bash
docker build -t my-jmeter:5.6.3 .
```

Run the default test:

- Linux / macOS / WSL:

  ```bash
  docker run --rm \
    --env-file jmeter.env \
    -v "${PWD}/tests:/jmeter/tests" \
    -v "${PWD}/data:/jmeter/data" \
    -v "${PWD}/results:/jmeter/results" \
    my-jmeter:5.6.3
  ```
- Git Bash on Windows: same command, but prefix it with `MSYS_NO_PATHCONV=1`, otherwise Git Bash rewrites `/jmeter/...` into a Windows path:

  ```bash
  MSYS_NO_PATHCONV=1 docker run --rm \
    --env-file jmeter.env \
    -v "${PWD}/tests:/jmeter/tests" \
    -v "${PWD}/data:/jmeter/data" \
    -v "${PWD}/results:/jmeter/results" \
    my-jmeter:5.6.3
  ```
- PowerShell:

  ```powershell
  docker run --rm --env-file jmeter.env `
    -v "${PWD}/tests:/jmeter/tests" `
    -v "${PWD}/data:/jmeter/data" `
    -v "${PWD}/results:/jmeter/results" `
    my-jmeter:5.6.3
  ```

Docker Compose avoids the Git Bash path issue, so it is the recommended way to run on Windows.

## Troubleshooting

| Symptom                                                              | Cause / fix                                                                                   |
| -------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| `failed to connect to the docker API ... dockerDesktopLinuxEngine` | Docker Desktop is not running. Start it and wait for "Engine running"                         |
| `unknown shorthand flag: 'r' in -rm`                               | Use two dashes: `--rm`                                                                      |
| `TEST_FILE is required`                                            | `TEST_FILE` is missing from the env file, or the file was not loaded                        |
| `bad interpreter` or `^M` error                                  | `entrypoint.sh` has CRLF line endings. Run `sed -i 's/\r$//' entrypoint.sh`, then rebuild |
| Cannot find `tests/...`                                            | The file name is case-sensitive (`Loadrun-1.jmx`)                                           |
| Report folder error                                                  | `RUN_ID` was reused. Use a new one or delete the old folder                                 |
| `NumberFormatException` loading the `.jmx`                       | A function is stored in an `intProp`/`longProp`; change it to `stringProp`              |
| Overrides ignored (`Props` line shows old values)                  | Use `-e JMX_...` with `docker compose run`; shell variables are not passed in             |
| `Err: 100%` in the summary                                         | The container cannot reach the target (check VPN/proxy and `JMX_HOST`)                      |
| Command "not found" with odd characters                              | Hidden character from the Up-arrow. Press Ctrl+U and retype                                   |

## Stop and clean up

`docker compose run --rm` needs no cleanup. To stop a running test, press Ctrl+C. If you used `docker compose up`, stop and remove its containers with:

```bash
docker compose down
```
