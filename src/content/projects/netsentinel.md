---
title: NetSentinel
category: Cybersecurity & AI
summary: Mixture-of-Experts intrusion detection for software-defined IoT networks.
problem: Traffic from different IoT devices can conceal very different threats. NetSentinel learns how much weight to give each specialist model for a particular window of traffic.
action: Trace a detection
diagram: 0
featured: true
domain: "Intelligent cybersecurity"
kind: "Detection prototype"
question: "How much weight should each detector carry?"
technologies: ["PyTorch", "PCAP", "Mininet", "Ryu", "OpenFlow"]
context: "A burst of packets can look unusual because a device is busy or because the network is under pressure. A detector that sees only totals misses the order of events. A detector trained for one pattern may miss another. NetSentinel investigates how to combine those different views of the same traffic."
caption: "The highlighted branch follows one contribution through a simplified model. The unified gateway runs all its experts and weights their outputs together."
decisions:
  [
    [
      "Represent traffic in windows",
      "The gateway processes captured packets in windows. Static features describe a window as a whole. Sequence features preserve how observations change within it. Two windows can have similar totals even when one contains a concentrated burst and the other spreads activity over time.",
    ],
    [
      "Combine complementary signals",
      "The unified model includes convolutional and recurrent specialists for denial of service and ARP spoofing. An autoencoder adds a different signal by comparing its reconstruction with the original input. A large discrepancy can indicate unfamiliar traffic, but it cannot identify the cause on its own.",
    ],
    [
      "Weight the experts together",
      "A gating network converts the combined features into softmax weights. The gateway multiplies each frozen expert’s output by its weight and passes the resulting vector to a classifier. Running every expert preserves competing evidence at the cost of computing every response.",
    ],
    [
      "Separate detection from response",
      "The project documents a Mininet replay setup with a Ryu controller and OpenFlow. The controller code passes window features to the model. A score still needs an explicit policy before it can justify a change in forwarding. A false alarm at that boundary could interrupt legitimate traffic.",
    ],
  ]
evaluation: "The evaluation guide separates captures by file and fits the decision threshold on validation windows. Its binary report groups denial of service and ARP traffic together. The useful follow-up is to inspect errors separately for each family, then align the windows with complete incidents during replay."
limits: "Several alerts can belong to a single incident. A window-level score cannot establish incident coverage, time to detection or successful containment. The repository describes the report format, but a matched checkpoint, split and run record are needed to publish a comparison."
evidence:
  {
    "url": "https://github.com/OmarTawad/SDN_AI_GP/tree/bcaae65828ff9221a5287ea64d72a0c51e5b692f",
    "revision": "bcaae65828ff9221a5287ea64d72a0c51e5b692f",
  }
publicationApproval: "pending"
verification: owner-supplied
visibility: summary
---

Follow one specialist through the diagram. The gateway weights its response alongside the other experts before classification.
