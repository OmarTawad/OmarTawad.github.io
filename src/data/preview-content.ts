// Owner-supplied CV summaries. No credential or publication independently verified.
export const profile = {
  name: "Omar Awad",
  location: "Dubai, UAE",
  focus: "Cybersecurity, artificial intelligence and enterprise technology.",
  linkedin: "https://www.linkedin.com/in/omartawad/",
  github: "https://github.com/OmarTawad",
  source: "Owner CVs",
  verified: false,
};
export const projects = [
  {
    title: "NetSentinel",
    category: "Cybersecurity & AI",
    summary:
      "Mixture-of-Experts intrusion detection for software-defined IoT networks.",
    status: "IEEE · Published",
    detail:
      "A routing gate selects a specialist model for incoming traffic. The selected path leads to a detection decision.",
  },
  {
    title: "OMAR",
    category: "Network security",
    summary: "OpenFlow-Based Management and Authentication with Resilience.",
    status: "IEEE · Published",
    detail:
      "A switch requests access from an SDN controller. The concept uses a blockchain identity check to distinguish authorized and denied requests.",
  },
  {
    title: "PRISM",
    category: "Distributed AI",
    summary:
      "Precision-Aware Reinforcement Learning for Scalable Federated Model Training.",
    status: "ACM · Under review",
    detail:
      "A coordinator selects training precision for clients with different computing resources. Their updates return to a common model.",
  },
] as const;
export const roles = [
  {
    org: "SAP EMEA",
    title: "Young Professionals Program",
    dates: "Oct 2026 — Nov 2026",
    focus:
      "Professional training in SAP S/4HANA Cloud Public Edition, SAP Activate, identity and access management, and SAP Business AI.",
  },
  {
    org: "Capgemini",
    title: "Junior AI Analyst",
    dates: "May 2025 — Sep 2025",
    focus:
      "DevSecOps, vulnerability scanning, virtualized environments, access control and retrieval-augmented generation.",
  },
  {
    org: "STEMA",
    title: "Technical Specialist & Presenter",
    dates: "May 2023 — Aug 2023",
    focus:
      "Robotics, drone systems, Python, Java, software testing and technical presentations.",
  },
] as const;
export const credentials = [
  ["Education", "Canadian University Dubai", "Computer & Network Engineering"],
  ["Graduation", "Magna Cum Laude", "3.8 / 4.0 GPA · May 2026"],
  ["Training", "SAP EMEA", "Young Professionals Program"],
  ["Security", "CompTIA Security+", "CV-reported credential"],
];
