# Trust Model

Each decision and piece of evidence declares its authority. Authority is not inferred from confidence or eloquence.

From highest to lowest:

1. `user_decision` — an explicit decision by the user.
2. `verified_repository` — observed Git state, source code, CI, or test output.
3. `authoritative_record` — an authoritative external record, including broker records when referenced outside this system.
4. `reviewed_document` — a versioned and reviewed design, handoff, or research source.
5. `ai_report` — an AI conclusion, hypothesis, or recommendation.
6. `unverified` — preliminary or unsupported information.

Rules:

- A later lower-authority event cannot overwrite a higher-authority decision.
- Supersession must be explicit through event references.
- Conflicting claims remain visible until a higher-authority resolution is recorded.
- `tested`, `reviewed`, `approved`, `merged`, and `deployed` require their own evidence.
- Generated context cites event IDs and never becomes more authoritative than its sources.
- Persistent Memory results are historical evidence indexes. Their authority comes only from their cited original source and exact passage, never from retrieval rank or inclusion in a context bundle.
- Broker or live operational state is always a reference to an external authority, never current merely because it appears in Sync.
