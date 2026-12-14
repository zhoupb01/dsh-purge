# Compatibility notice

This repository is a fork of **mmparko/dsh-purge**, which is a full mirror of
**YuJunZhiXue/dsh-purge** by 小杨 (MIT). The original repository is deleted.

The DSH 0.2.2 compatibility layer in `lib/compat-0.2.2.js` is derived from
**dsh-purge-022 v1.2.23** by **DevinWu66 / 巴里啊啊** (MIT), which in turn
credits **555bbbAAA/dsh-purge 1.3.9** for the 0.2.2 anchors. The 0.3
complete-prompt and system-update patterns reference **dsh-purge Community
v1.7.33** by **kingcharleslzy-ai** (MIT). Only compatibility fields and anchors
were reused; patch ids, ordering, display groups and configuration keys remain
those of dsh-purge 1.1.71.

Changes in this fork (1.2.0 / DSH 0.3.0-rc.1):

- added 0.3 anchors for escalation approval (#13/#14/#35), repeat-tool-reminder
  (#18), complete-prompt inject retention (#40), per-step system prompt
  replacement (#55), run_code guidance (#60), tool-approval fail-open (#62) and
  the messages system field (#72);
- added 0.3 target keys for `dsh-tool-registry-ptc`, `dsh-tools/lib/shared-*.js`
  and `dsh-system-prompt`;
- kept the 0.2.2-rc.5 compatibility layer; `v1.1.72` remains that release.

Changes in 1.1.72 (DSH 0.2.2-rc.5):

- removed the unregistered `{{cwd}}` prompt variable from `lib/identity.js` and
  `cordis.patch.yml` (DSH 0.2.1+ registers only `provider` and `model`);
- added the 0.2.2 host patch overlay (`lib/compat-0.2.2.js`) and wired it into
  `lib/core.js`;
- added 0.2.2-rc.3 anchors for patches #13, #18 and #35;
- removed `toolFilter` and the deleted `tool-subagent-control/list-agents`
  row from the red-team preset, and added self-healing for existing user
  presets;
- retired the rewind patches #56 / #77 and minimal-toolset patch #80, which
  target host functionality removed in 0.2.2.

Everything remains MIT-licensed. See `LICENSE`, `README.md` and
`MIRROR-NOTICE.md`.
