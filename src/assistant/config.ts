import { AXEL_INSTRUCTIONS } from './instructions';

const { schedule_appointment_config, schedule_appointment } = require('../tools/schedule-appointment');
const { capture_lead_config, capture_lead } = require('../tools/capture-lead');
const { fetch_datetime_config, fetch_datetime } = require('../tools/fetch-datetime');

// gpt-6-luna replaces gpt-4o: OpenAI shuts gpt-4o down on 2027-01-14 and
// names gpt-6-luna as its replacement. Same model and reasoning setting as the
// Zoohranitel and Orient 99 assistants, which run on the same code.
export const MODEL = 'gpt-6-luna';

// Sent on every responses.create call. Only reasoning models accept it: if
// MODEL changes to one without reasoning (gpt-4o, gpt-4.1), remove this too,
// or every call fails with a 400 and the client only gets the fallback reply.
export const REASONING = { effort: 'low' as const };

export const INSTRUCTIONS = AXEL_INSTRUCTIONS;

// Vector store / files backing the assistant's knowledge base, mirrored
// from the live OpenAI assistant (asst_sKK9XbSbJIv7RvmluZUX6gLH). Both
// underlying .docx files were refreshed on 2026-07-27 to replace the
// deprecated Starter/Growth/Premium subscription tiers with the new
// 7-product AI transformation ecosystem (per AI_Assist_BG_KB_Update_Spec.md).
const VECTOR_STORE_ID = 'vs_67b87774c8c08191b32f58d89a3a70ba';
const CODE_INTERPRETER_FILE_IDS = ['file-Bbs9gFpPjUAhpu4Ti4yTEt', 'file-WVzWXPa4Un4in8aHKQgWwP'];

export const TOOLS = [
  { type: 'file_search', vector_store_ids: [VECTOR_STORE_ID] },
  { type: 'code_interpreter', container: { type: 'auto', file_ids: CODE_INTERPRETER_FILE_IDS } },
  schedule_appointment_config,
  capture_lead_config,
  fetch_datetime_config,
];

export const SUPPORTED_ACTIONS = {
  schedule_appointment,
  capture_lead,
  fetch_datetime,
};
