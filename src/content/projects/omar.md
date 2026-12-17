---
title: OMAR
category: Network security
summary: OpenFlow-Based Management and Authentication with Resilience.
problem: An unauthorized switch can request network access. OMAR proposes pairing an OpenFlow controller with blockchain-backed device authentication.
action: Follow an access request
diagram: 1
featured: true
domain: "Network authentication"
kind: "Protocol design"
question: "When should a controller trust a new switch?"
technologies: ["OpenFlow", "SDN", "Ledger-backed identity"]
context: "A controller can receive a connection request before it has any reason to trust the device making it. If the request itself is treated as proof of identity, an unfamiliar switch could be admitted under a familiar name. OMAR places a verification decision at that boundary."
caption: "Proposed admission sequence. The controller checks a switch’s claimed identity against a ledger before returning an illustrative decision. The controller can admit the switch or refuse access."
decisions:
  [
    [
      "Keep admission at the controller",
      "In the proposed flow, the switch presents its identity when it requests access. The controller has a network-wide view of admission policy. Keeping verification here gives the network one place to apply that policy consistently.",
    ],
    [
      "Distinguish a record from its owner",
      "A ledger can provide a shared history of enrolled identities. A matching entry still leaves a question unanswered. Is the connecting device entitled to use that identity? A deployment would need a trusted enrollment process and proof linking the requester to its record.",
    ],
    [
      "Handle uncertainty explicitly",
      "Consider a controller that cannot reach the ledger. Refusing new requests protects the boundary but may delay legitimate reconnections. Relying on cached records improves availability at the risk of accepting a revoked device. The architecture needs a freshness rule before that trade-off can be tested.",
    ],
  ]
evaluation: "A useful assessment would compare an enrolled switch, an unknown identity and a revoked identity under the same admission policy. Repeating the cases with delayed ledger responses would separate the time spent checking identity from the time spent establishing the connection."
limits: "This is a design study. The controller implementation, ledger platform and test records remain unconfirmed. The important distinction is between preserving a record and proving control of an identity. The design alone establishes neither resistance to impersonation nor deployment performance."
publicationApproval: "pending"
verification: owner-supplied
visibility: summary
---

A switch asks to join the network. The controller checks its identity against a blockchain ledger. The solid path illustrates permission to connect. The dashed path shows denial.
