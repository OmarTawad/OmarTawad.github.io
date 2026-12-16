import { roles } from "./experience";
import { education } from "./profile";

// Owner CV, pending publication clearance. Exclude from every static build.
export const preview = import.meta.env.DEV
  ? {
      honors: "Magna Cum Laude · GPA 3.8/4.0",
      credentials: "Three SAP certifications · CompTIA Security+",
      leadership:
        "As IEEE Project Director for Community Outreach and Vice President of the CUD Networking Club, I combined technical education with community outreach and mentoring.",
      reports: [
        "IEEE · Published",
        "IEEE · Published",
        "ACM · Under review",
        "ACM · Under review",
      ],
    }
  : undefined;

const [training, analyst, presenter] = roles;
export const milestones = [
  {
    ...training,
    note: "Professional training in cloud business processes and identity management.",
  },
  {
    org: education.university,
    title: education.field,
    dates: education.date,
    note: ["Bachelor of Science", preview?.honors].filter(Boolean).join(" · "),
  },
  {
    ...analyst,
    note: "Security checks in software delivery and retrieval for AI applications.",
  },
  {
    ...presenter,
    note: "Technical presentations, robotics and software testing.",
  },
];
export const fields = [
  [
    "Cybersecurity",
    "NetSentinel & Capgemini",
    "Intrusion detection, vulnerability scanning and access control in software delivery.",
  ],
  [
    "Artificial intelligence",
    "PRISM & NetSentinel",
    "Reinforcement learning for federated training and specialist deep learning models for detection.",
  ],
  [
    "Systems engineering",
    "OMAR",
    "Software-defined networking, OpenFlow and controller decisions across distributed devices.",
  ],
  [
    "Enterprise technology",
    "SAP EMEA training",
    "SAP S/4HANA Cloud Public Edition, SAP Activate, identity management and SAP Business AI.",
  ],
];
interface Study {
  name: string;
  question: string;
  url?: string;
}
export const studies: Study[] = [
  {
    name: "NetSentinel",
    question:
      "Which traffic features should guide the choice of a specialist detector?",
  },
  {
    name: "OMAR",
    question:
      "How can a controller check a switch’s identity against a shared ledger?",
  },
  {
    name: "PRISM",
    question:
      "Can a single policy choose both the participants and the precision for a training round?",
  },
  {
    name: "On-Device Edge Training",
    question:
      "Which training techniques and frameworks fit the compute limits of edge devices?",
  },
];
