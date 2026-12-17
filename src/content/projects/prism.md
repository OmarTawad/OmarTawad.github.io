---
title: PRISM
category: Distributed AI
summary: Precision-Aware Reinforcement Learning for Scalable Federated Model Training.
problem: Clients have unequal computing resources. A PPO policy adapts client selection and numerical precision for each round of federated training.
action: Explore a training round
diagram: 2
featured: true
domain: "Distributed artificial intelligence"
kind: "Federated learning prototype"
question: "Which clients can finish the next round?"
technologies: ["Flower", "PyTorch", "PPO", "MobileNetV2", "CIFAR-10"]
context: "In federated learning, clients train a shared model on local data and send updates to a coordinator. A demanding round can exclude devices with fewer resources. If those devices hold different examples, repeatedly skipping them can also change what the global model learns."
caption: "Conceptual training round. Neutral identifiers represent clients with different resources. A PPO policy requests participation and precision. The client must report what actually ran."
decisions:
  [
    [
      "Make participation part of the policy",
      "The project uses Proximal Policy Optimization (PPO) to explore a joint choice for each client. The action can skip a client or request FP32, FP16 or INT8. Selecting a client and deciding how it should work are linked because the requested format can affect its ability to finish.",
    ],
    [
      "Keep a record of the actual method",
      "A policy action is a request. The compression dispatcher distinguishes floating-point conversion, static quantization and quantization-aware training. Static INT8 needs calibration data. When a fallback applies, the effective method can differ from the requested one. The client tracks those fields separately.",
    ],
    [
      "Account for the return path",
      "A smaller representation in transit does not imply that local training used the same arithmetic. The documented baseline returns full-precision updates to the server. Transport size, training precision and aggregation precision therefore need separate accounting.",
    ],
  ]
evaluation: "The project documents a MobileNetV2 workload on CIFAR-10 with both uniformly distributed and deliberately skewed client partitions. Compare fixed and adaptive policies on matching partitions. For each round, align the requested actions with actual methods, completed updates, dropout and global evaluation."
limits: "A round can finish sooner simply because fewer clients contributed. Reading completion time alongside coverage and accuracy helps distinguish a resource trade-off from a training improvement. No matched experiment logs establish a speedup, accuracy gain or reduction in dropout here."
evidence:
  {
    "url": "https://github.com/OmarTawad/FL_PPO_PRJ/tree/cf5b47c1583723e6e337d5e190d4fb544d1095a4",
    "revision": "cf5b47c1583723e6e337d5e190d4fb544d1095a4",
  }
publicationApproval: "pending"
verification: owner-supplied
visibility: summary
---

Clients have different computing limits. A PPO policy chooses which clients participate and selects the numerical precision for their work. Their updates feed the shared model for the next round.
