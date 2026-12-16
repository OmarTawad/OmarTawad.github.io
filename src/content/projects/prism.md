---
title: PRISM
category: Distributed AI
summary: Precision-Aware Reinforcement Learning for Scalable Federated Model Training.
problem: Clients have unequal computing resources. A PPO policy adapts client selection and numerical precision for each round of federated training.
action: Explore a training round
diagram: 2
verification: owner-supplied
visibility: summary
---

Clients have different computing limits. A PPO policy chooses which clients participate and selects the numerical precision for their work. Their updates feed the shared model for the next round.
