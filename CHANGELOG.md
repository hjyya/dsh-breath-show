# Changelog

All notable changes to this project are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2026-12-17

### Added

- Initial release of the breath-form cast overlay plugin.
- Floating "呼吸实录" panel logging third-party plugin tool/skill invocations with argument summary, duration, success state and result excerpt.
- Staged cast banners (序 / 中盘 / 白热) that escalate particles, impact and color with per-task invocation count.
- Battle dialogue on long waits, failures and stage transitions.
- Finishing-move flourish at task end, silent when no third-party plugin was invoked.
- Optional WebAudio sound effects, muted by default.
- Read-only same-origin SSE stream `/dsh-breath/stream`, in-memory records only, with argument/result truncation and sensitive-field redaction.
