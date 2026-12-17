---
title: Bare-Metal Edge Intelligence
category: Edge computing
summary: Investigating split inference on a Raspberry Pi with a Unikraft runtime.
problem: A small board must fit model weights and working memory alongside its network stack. The split point determines what stays on the board and what crosses the wire.
action: Explore the platform
diagram: 3
featured: false
domain: "Embedded and edge systems"
kind: "Platform investigation"
question: "Where should a small device hand off inference?"
technologies: ["Raspberry Pi 4", "ARM64", "Unikraft", "C", "QEMU"]
context: "A split model runs an early portion on the device and sends an intermediate representation to a second machine. Moving the split changes both the memory the device needs and the data it must send. UniSplit explores that boundary for an edge device with a limited memory budget."
caption: "Source code covers the embedded model check. Board networking remains experimental. The dashed handoff marks a planned end-to-end device test."
decisions:
  [
    [
      "Bring up a smaller execution environment",
      "A conventional operating system supplies a process environment and drivers before an application starts. A unikernel packages selected system services with the workload. Reducing that surface makes the boot path, memory layout and hardware support part of the application’s engineering problem.",
    ],
    [
      "Establish a checkpoint before inference",
      "The Pi target’s C self-test loads an embedded model, checks output shape and parameter pointers, and validates a reference input. Serial markers distinguish entry from a failed check. Embedding weights avoids a filesystem dependency during early boot, but the weights and working buffers still have to fit in memory.",
    ],
    [
      "Isolate the network boundary",
      "A board test needs to distinguish firmware handoff, discovery of usable memory and heap setup from Ethernet driver and physical link initialization. UART output can locate the last completed step. A packet capture can then show whether a frame left the board or a reply returned.",
    ],
    [
      "Test the split across machines",
      "The native runtime separates computation from transport. The next integration test would compare the intermediate tensor from the board with a reference, then check its shape and encoding at the receiving endpoint before comparing final predictions.",
    ],
  ]
integration:
  - ["Implemented in source", "Embedded weights", "Load and check tensor shape"]
  - ["Experimental on board", "Network transport", "Driver and link bring-up"]
  - [
      "Planned board test",
      "Remote inference",
      "Send activation and compare output",
    ]
evaluation: "The project distinguishes ARM64 emulation from Raspberry Pi hardware. QEMU can exercise the boot and application path. The handoff guide targets the Raspberry Pi 4 Model B. Only a board run can establish physical device behavior. A controlled comparison would hold the input constant across the native reference, emulator and board."
limits: "The self-test checks model loading. A successful load alone cannot demonstrate a completed inference. ICMP reachability, router access, MQTT messaging and the full board-to-cloud path still need traceable validation before any deployment or performance claim."
evidence:
  {
    "url": "https://github.com/OmarTawad/unikernel_prj/tree/76cab40d7a959511127eab95dc11ef4a6b487f63",
    "revision": "76cab40d7a959511127eab95dc11ef4a6b487f63",
  }
publicationApproval: "pending"
verification: owner-supplied
visibility: summary
---
