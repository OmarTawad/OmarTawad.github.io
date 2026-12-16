---
title: NetSentinel
category: Cybersecurity & AI
summary: Mixture-of-Experts intrusion detection for software-defined IoT networks.
problem: Traffic from different IoT devices can conceal very different threats. NetSentinel routes traffic features to specialist deep learning models, each looking for a different pattern.
action: Trace a detection
diagram: 0
verification: owner-supplied
visibility: summary
---

Start with a traffic flow. Its features feed a routing gate, which selects an expert. Follow the highlighted path from that expert to the final intrusion decision.
