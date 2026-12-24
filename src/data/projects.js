// Public repos are linked; private projects are described as concepts only.
export const PROJECTS = [
  {
    name: "fpl-assistant",
    kind: "open-source",
    language: "Python",
    description:
      "Fantasy Premier League assistant: squad, transfers and scouting over live data, exposed as MCP tools.",
    tags: ["Python", "MCP", "FPL API"],
    url: "https://github.com/mpvii/fpl-assistant",
  },
  {
    name: "england-golf-mcp",
    kind: "open-source",
    language: "Python",
    description:
      "MCP server for My England Golf: WHS handicap, score history and competition results.",
    tags: ["Python", "MCP", "Golf"],
    url: "https://github.com/mpvii/england-golf-mcp",
  },
  {
    name: "intelligent-golf-mcp",
    kind: "open-source",
    language: "Python",
    description:
      "MCP server for an Intelligent Golf club account: WHS handicap, round history, competitions and tee times.",
    tags: ["Python", "MCP", "Golf"],
    url: "https://github.com/mpvii/intelligent-golf-mcp",
  },
  {
    name: "stack-system-mcp",
    kind: "open-source",
    language: "Python",
    description:
      "Read-only MCP server for TheStack System speed-training account: programme, latest session speeds, baseline, checkpoints and stats.",
    tags: ["Python", "MCP", "Golf"],
    url: "https://github.com/mpvii/stack-system-mcp",
  },
  {
    name: "liftoff-mcp",
    kind: "open-source",
    language: "Python",
    description:
      "MCP server to read and write Liftoff (gymbros.com) training routines, in kilograms.",
    tags: ["Python", "MCP", "Training"],
    url: "https://github.com/mpvii/liftoff-mcp",
  },
  {
    name: "monzo-mcp",
    kind: "open-source",
    language: "Python",
    description:
      "MCP server for the Monzo Developer API: read tools plus preview/confirm-gated writes.",
    tags: ["Python", "MCP", "Fintech"],
    url: "https://github.com/mpvii/monzo-mcp",
  },
  {
    name: "ios-release-workflows",
    kind: "open-source",
    language: "GitHub Actions",
    description:
      "Reusable GitHub Actions workflow: archive, export and upload an iOS app to TestFlight with an App Store Connect key.",
    tags: ["CI/CD", "iOS", "GitHub Actions"],
    url: "https://github.com/mpvii/ios-release-workflows",
  },
  {
    name: "release",
    kind: "open-source",
    language: "Python",
    description:
      "Version a repository from its conventional commits, tag it, and publish a GitHub Release. No Vault, no Slack.",
    tags: ["Python", "CI/CD", "Tooling"],
    url: "https://github.com/mpvii/release",
  },
  {
    name: "Scratch",
    kind: "concept",
    language: "SwiftUI",
    description:
      "Private golf training app — offline-first practice tracking, drills, programmes and stats.",
    tags: ["SwiftUI", "iOS", "Golf"],
  },
  {
    name: "Chains",
    kind: "concept",
    language: "SwiftUI",
    description:
      "Private iOS habit tracker: daily check-ins, chains that survive a missed day, and a home-screen widget.",
    tags: ["SwiftUI", "iOS", "Widget"],
  },
  {
    name: "Sonic Companion",
    kind: "concept",
    language: "Swift / Python",
    description:
      "iPhone companion app for my agent workflow — status, run history and local notifications via a Mac bridge.",
    tags: ["iOS", "Python", "Tooling"],
  },
  {
    name: "Putt",
    kind: "concept",
    language: "Python",
    description:
      "Exputt recorder, dashboard and MCP server for golf putting practice.",
    tags: ["Python", "MCP", "Golf"],
  },
  {
    name: "Rota",
    kind: "concept",
    language: "SwiftUI",
    description:
      "iOS view over a household's shared Reminders lists: what is due per person, and who is carrying the load.",
    tags: ["SwiftUI", "iOS", "Productivity"],
  },
  {
    name: "Scorer",
    kind: "concept",
    language: "Swift / watchOS",
    description: "watchOS app to keep track of 5-a-side football.",
    tags: ["watchOS", "Swift", "Football"],
  },
  {
    name: "Touchgrass",
    kind: "concept",
    language: "Swift",
    description:
      "Private single-user browser shell for Instagram and Facebook on iPhone.",
    tags: ["Swift", "iOS"],
  },
];
