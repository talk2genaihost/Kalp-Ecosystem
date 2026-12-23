/**
 * KALP-HPI-001: provider-neutral Performance Score validation.
 * Structural validation only; artistic quality and emotional authenticity require human review.
 */
export function validatePerformanceScore(score) {
  const errors = [];
  const advisories = [];
  const required = ["schema_version", "score_id", "scene_id", "character_id", "profile_id", "domain", "dramatic_intention", "moments", "continuity", "governance"];
  if (!score || typeof score !== "object" || Array.isArray(score)) {
    return { ok: false, status: "REJECTED", errors: ["SCORE_MUST_BE_OBJECT"], advisories };
  }
  for (const key of required) if (score[key] === undefined || score[key] === null) errors.push(`MISSING_${key.toUpperCase()}`);
  if (score.schema_version !== "KALP-HPI-PERFORMANCE-SCORE-1.0") errors.push("UNSUPPORTED_SCHEMA_VERSION");
  if (!["THEATRE", "CINEMA", "BOTH"].includes(score.domain)) errors.push("INVALID_DOMAIN");
  const d = score.dramatic_intention;
  if (d && !["objective", "obstacle", "playable_action"].every(k => typeof d[k] === "string" && d[k].trim())) errors.push("INCOMPLETE_DRAMATIC_INTENTION");
  if (!Array.isArray(score.moments) || score.moments.length === 0) errors.push("AT_LEAST_ONE_MOMENT_REQUIRED");
  const ids = new Set();
  let previous = null;
  for (const m of Array.isArray(score.moments) ? score.moments : []) {
    if (!m || typeof m !== "object") { errors.push("MOMENT_MUST_BE_OBJECT"); continue; }
    if (!m.moment_id || ids.has(m.moment_id)) errors.push("MOMENT_ID_MISSING_OR_DUPLICATE");
    ids.add(m.moment_id);
    if (!Number.isInteger(m.start_ms) || !Number.isInteger(m.end_ms) || m.start_ms < 0 || m.end_ms <= m.start_ms) errors.push(`INVALID_TIMING:${m.moment_id || "unknown"}`);
    if (previous && Number.isInteger(m.start_ms) && m.start_ms < previous.end_ms) errors.push(`MOMENT_OVERLAP_OR_OUT_OF_ORDER:${m.moment_id || "unknown"}`);
    if (previous && m.continuity?.before_state && previous.continuity?.after_state && m.continuity.before_state !== previous.continuity.after_state) errors.push(`CONTINUITY_HANDOFF_MISMATCH:${m.moment_id || "unknown"}`);
    for (const key of ["trigger", "action", "body", "voice", "listening", "continuity"]) if (m[key] === undefined || m[key] === null) errors.push(`MISSING_${key.toUpperCase()}:${m.moment_id || "unknown"}`);
    if (m.trigger && (!m.trigger.type || !m.trigger.description)) errors.push(`INCOMPLETE_TRIGGER:${m.moment_id || "unknown"}`);
    if (m.body && !["posture", "movement", "gesture", "eye_target", "facial_actions"].every(k => m.body[k] !== undefined)) errors.push(`INCOMPLETE_BODY_DIRECTION:${m.moment_id || "unknown"}`);
    if (m.voice && !["delivery", "pace", "pitch", "texture", "breath", "pauses_ms"].every(k => m.voice[k] !== undefined)) errors.push(`INCOMPLETE_VOICE_DIRECTION:${m.moment_id || "unknown"}`);
    if (m.listening && (!m.listening.attention_target || !m.listening.response_cue)) errors.push(`INCOMPLETE_LISTENING_DIRECTION:${m.moment_id || "unknown"}`);
    previous = m;
  }
  if (score.governance?.review_required !== false && score.governance?.status === "APPROVED" && !score.governance?.reviewer) errors.push("APPROVAL_REQUIRES_REVIEWER");
  if (score.governance?.status !== "APPROVED") advisories.push("HUMAN_REVIEW_REQUIRED_BEFORE_PRODUCTION");
  if (!score.governance?.source_ids?.length) advisories.push("NO_RESEARCH_LINEAGE_ATTACHED");
  return { ok: errors.length === 0, status: errors.length ? "REJECTED" : "STRUCTURE_VALID", errors, advisories, score_id: score.score_id };
}

export function createPerformanceScore(input) {
  const score = { ...input, schema_version: "KALP-HPI-PERFORMANCE-SCORE-1.0" };
  const result = validatePerformanceScore(score);
  return { score, validation: result };
}
