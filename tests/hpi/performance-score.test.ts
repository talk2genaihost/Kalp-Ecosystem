import test from "node:test";
import assert from "node:assert/strict";
import { validatePerformanceScore } from "../../apps/cinematic-studio/hpi/runtime/performance-score.js";

const validScore = () => ({
  schema_version: "KALP-HPI-PERFORMANCE-SCORE-1.0", score_id: "S1", scene_id: "SC1", character_id: "CHAR1",
  profile_id: "HPI-PROFILE-STANISLAVSKI_INSPIRED", domain: "CINEMA",
  dramatic_intention: { objective: "Win trust", obstacle: "Suspicion", playable_action: "Invite confidence" },
  moments: [{ moment_id: "M1", start_ms: 0, end_ms: 1800,
    trigger: { type: "OTHER_CHARACTER", description: "Partner looks away" }, action: "Wait, then offer reassurance",
    body: { posture: "Still", movement: "Small turn", gesture: "Open palm", eye_target: "Partner", facial_actions: ["Relax jaw"] },
    voice: { delivery: "Quiet", pace: "Measured", pitch: "Mid", texture: "Warm", breath: "Unforced", pauses_ms: [250] },
    listening: { attention_target: "Partner", response_cue: "Partner's breath changes" },
    continuity: { before_state: "Guarded", after_state: "Tentatively open" } }],
  continuity: { entry_state: "Guarded", exit_state: "Tentatively open" },
  governance: { version: "1.0.0", status: "DRAFT", source_ids: [], review_required: true }
});

test("accepts a structurally complete performance score", () => {
  const result = validatePerformanceScore(validScore());
  assert.equal(result.ok, true);
  assert.equal(result.status, "STRUCTURE_VALID");
});

test("rejects invalid moment timing", () => {
  const score = validScore();
  score.moments[0].end_ms = 0;
  assert.equal(validatePerformanceScore(score).ok, false);
});

test("rejects discontinuous moment handoffs", () => {
  const score = validScore();
  score.moments.push({ ...score.moments[0], moment_id: "M2", start_ms: 1800, end_ms: 2600,
    continuity: { before_state: "Angry", after_state: "Calm" } });
  assert.ok(validatePerformanceScore(score).errors.some(e => e.startsWith("CONTINUITY_HANDOFF_MISMATCH")));
});

test("keeps human review advisory separate from structural validity", () => {
  const result = validatePerformanceScore(validScore());
  assert.equal(result.ok, true);
  assert.ok(result.advisories.includes("HUMAN_REVIEW_REQUIRED_BEFORE_PRODUCTION"));
});
