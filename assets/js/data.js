export const REGISTRY = {
  "HXH-001": {
    status: "VERIFIED",
    name: "Gon Freecss",
    rank: "Single Star Hunter",
    stars: 1,
    reputation: 91,
    issued: "2021-03-12",
    expires: "2026-03-12",
    affiliation: "Association Member",
    origin: "Whale Island",
    violations: []
  },
  "HXH-002": {
    status: "VERIFIED",
    name: "Killua Zoldyck",
    rank: "Single Star Hunter",
    stars: 1,
    reputation: 95,
    issued: "2021-03-12",
    expires: "2026-03-12",
    affiliation: "Association Member",
    origin: "Kukuroo Mountain",
    violations: [
      { date: "2022-08-04", type: "Unauthorized use of lethal force", severity: "minor" }
    ]
  },
  "HXH-099": {
    status: "BANNED",
    name: "Illumi Zoldyck",
    rank: "Double Star Hunter",
    stars: 2,
    reputation: 44,
    issued: "2018-09-01",
    expires: "2028-09-01",
    affiliation: "SUSPENDED",
    origin: "Kukuroo Mountain",
    banReason: "Conspiracy against the Hunter Association",
    banExpires: "2027-01-01",
    violations: [
      { date: "2023-02-17", type: "Unauthorized contract assassination", severity: "critical" },
      { date: "2022-11-03", type: "Infiltration of restricted archive", severity: "major" },
      { date: "2022-04-22", type: "Falsifying mission reports", severity: "minor" }
    ]
  },
  "FAKE-000": {
    status: "INVALID"
  }
};
