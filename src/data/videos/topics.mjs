// Topic grouping of the 《HagiCode 实战录》 episodes, maintained here (gallery is read-only).
// Each entry is [episode number, Docs page that covers the feature]. Topic titles are in the `videos` i18n namespace.
export const VIDEO_TOPICS = [
  {
    id: 'proposals',
    episodes: [11, 12, 13, 14, 16].map((n) => [n, '/user-guide/proposals/']),
  },
  {
    id: 'automation',
    episodes: [
      [5, '/user-guide/cadence/'],
      [24, '/user-guide/cadence/'],
      [46, '/user-guide/cadence/'],
      [47, '/user-guide/cadence/'],
      [70, '/guides/scenarios/unattended-night-runs/'],
    ],
  },
  {
    id: 'quota',
    episodes: [6, 7, 50].map((n) => [n, '/user-guide/usage-and-quota/']),
  },
  {
    id: 'sessions',
    episodes: [
      [18, '/user-guide/steer-and-answer/'],
      [31, '/user-guide/sessions/'],
      [48, '/user-guide/keyboard-shortcuts/'],
      [69, '/user-guide/steer-and-answer/'],
      [71, '/user-guide/session-files-and-diff/'],
      [72, '/user-guide/steer-and-answer/'],
    ],
  },
  {
    id: 'repositories',
    episodes: [
      [30, '/user-guide/git/'],
      [52, '/user-guide/scope-and-checklist/'],
      [53, '/user-guide/git/'],
      [57, '/user-guide/projects/'],
      [58, '/guides/monospecs/'],
    ],
  },
  {
    id: 'longTasks',
    episodes: [
      [8, '/user-guide/loop/'],
      [9, '/user-guide/loop/'],
      [10, '/user-guide/loop/'],
      [59, '/user-guide/sagas/'],
      [60, '/user-guide/sagas/'],
      [62, '/user-guide/sagas/'],
      [63, '/user-guide/sagas/'],
      [64, '/user-guide/sagas/'],
      [66, '/user-guide/loop/'],
      [67, '/guides/scenarios/keep-docs-accurate-with-loop/'],
      [68, '/user-guide/loop/'],
      [73, '/user-guide/loop/'],
    ],
  },
  {
    id: 'parallel',
    episodes: [
      [28, '/guides/scenarios/parallel-agents/'],
      [29, '/guides/scenarios/parallel-agents/'],
      [32, '/guides/scenarios/multi-repo-feature/'],
      [49, '/user-guide/views/'],
      [65, '/user-guide/projects/'],
    ],
  },
  {
    id: 'agents',
    episodes: [
      [15, '/user-guide/agents/'],
      [42, '/user-guide/skill-kits/'],
      [43, '/user-guide/skill-kits/'],
      [44, '/user-guide/skills-and-hagitask/'],
      [54, '/guides/scenarios/team-conventions/'],
      [55, '/user-guide/prompt-library/'],
      [100, '/user-guide/skills-and-hagitask/'],
    ],
  },
  {
    id: 'docs',
    episodes: [26, 27].map((n) => [n, '/guides/scenarios/docs-and-translation/']),
  },
  {
    id: 'fixing',
    episodes: [
      [19, '/guides/scenarios/fix-a-bug/'],
      [20, '/guides/scenarios/fix-a-bug/'],
      [21, '/guides/scenarios/fix-a-bug/'],
      [22, '/guides/scenarios/fix-a-bug/'],
      [23, '/user-guide/voice-input/'],
      [25, '/user-guide/data-management/'],
      [45, '/user-guide/backlog/'],
    ],
  },
  {
    id: 'shipping',
    episodes: [
      [17, '/guides/scenarios/onboard-codebase/'],
      [33, '/guides/scenarios/multi-repo-feature/'],
      [34, '/guides/scenarios/large-refactor/'],
      [35, '/guides/scenarios/design-to-ui/'],
      [36, '/guides/scenarios/multi-repo-feature/'],
      [37, '/guides/scenarios/use-reference-docs/'],
      [38, '/guides/scenarios/large-refactor/'],
      [39, '/user-guide/skills-and-hagitask/'],
      [40, '/user-guide/mobile/'],
      [41, '/guides/scenarios/plan-a-release-with-backlog/'],
      [61, '/guides/scenarios/design-to-ui/'],
    ],
  },
]
