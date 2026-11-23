# ChatGPT desktop integration — not installed

MVP fallback: use the authorized GitHub connection to read generated state and exact event files.

Preferred future path: a narrow MCP façade exposing `read_context`, `prepare_handoff`, and approval-gated `publish_handoff`, all backed by the same core library. Direct GitHub edits to generated state are never valid.

