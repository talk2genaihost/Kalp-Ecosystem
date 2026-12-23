# KALP Human Performance Intelligence (HPI)

**Module:** KALP-HPI-001  
**Sprint:** 01 — foundation and canonical performance score  
**Status:** additive foundation; not yet connected to media generation or the Studio UI.

## Ownership and integration

HPI interprets dramatic intent and produces a versioned, provider-neutral Performance Score. It does not replace CSD engines:
- CSD-006 remains authoritative for character emotional state and continuity.
- CSD-015 remains authoritative for scene objectives and narrative intention.
- CSD-021 remains authoritative for blocking, visible performance and reaction choreography.
- CSD-019 remains authoritative for voice identity and scene audio.

HPI adds research provenance, acting-tradition profiles, interpretive guidance and a moment-level score that can later be mapped into those contracts. Existing Studio tabs and API routes are intentionally untouched.

## Sprint 01 contents

- `data/research-sources.json`: research-source catalogue with review states and limits.
- `data/acting-profiles.json`: versioned, explicitly scoped acting-convention profiles.
- `data/performance-score.schema.json`: canonical Performance Score contract.
- `runtime/performance-score.js`: dependency-free structural validator and continuity checks.

## Research governance

A source record is a research lead, not automatic authority. Claims must be extracted, contextualised and reviewed before they become approved knowledge. Translations and interpretations must retain lineage. Distinguish Bhāva (represented/evoked state in the dramatic framework) from Rasa (aesthetic experience); do not reduce Rasa to a character emotion label. Acting profiles describe selected principles, not an exhaustive or definitive reproduction of a pedagogy.

## Performance Score

The score separates:
1. Dramatic intention and playable action.
2. Character state and interpretive framework.
3. Observable body, face, gaze, voice and listening behaviour.
4. Timing, trigger and continuity.
5. Research lineage and human review.

No score claims that a renderer can produce every requested behaviour. Provider capability matching and actual rendering are later sprint gates.

## Validation

The runtime validator checks required structure, timing, unique moment IDs, character consistency and sequential continuity declarations. It does not judge artistic quality or emotional authenticity. Human/director review remains mandatory for approval.

## Next gate

Wire HPI output into CSD-006/015/021/019 through explicit adapters, add integration tests against real Studio contracts, then expose a UI workflow without replacing or hiding existing tabs.
