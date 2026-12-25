---
title: Schema-Grounded Agents for Enabling Emergent Multi-Device Reasoning in Smart Environments
date: 2026-06-22 # 会議の開催初日（DOI情報）
type: international
authors: Victor Romero II, Tomokazu Matsui, Yuki Matsuda, Hirohiko Suwa, Keiichi Yasumoto
venue: The 22nd International Conference on Distributed Computing in Smart Systems and the Internet of Things (DCOSS-IoT '26)
detail: pp.263-267
conferences:
  - DCOSS-IoT2026
keywords:
  - Small Language Model
  - Smart Home
organizations:
  - naist
doi: 10.1109/DCOSS-IoT69657.2026.00040
pdf: https://cocolab.jp/publication/files/202606_DCOSS-IoT_Victor.pdf
image: ../images/victor-schemagroundedagents-dcoss-iot2026.webp
bibtex: |
  @inproceedings{victor_schemaGroundedAgents_DCOSS-IoT2026,
    author={Romero II, Victor and Matsui, Tomokazu and Matsuda, Yuki and Suwa, Hirohiko and Yasumoto, Keiichi},
    title={{Schema-Grounded Agents for Enabling Emergent Multi-Device Reasoning in Smart Environments}},
    booktitle={The 22nd International Conference on Distributed Computing in Smart Systems and the Internet of Things (DCOSS-IoT '26)},
    pages={263--267},
    year={2026},
    doi={10.1109/DCOSS-IoT69657.2026.00040},
    url={https://doi.org/10.1109/DCOSS-IoT69657.2026.00040}
  }
---

## Abstract

Natural language offers a compelling interface for smart environments, enabling users to express high-level goals like ''Set the room for focused study'' more intuitively than traditional control mechanisms. Prior work shows that schema-driven data synthesis and low-rank adaptation can align small language models (SLMs) with device logic, but this parameter-level alignment often yields over-specialized behaviour that is brittle, non-extensible, and ill-suited for dynamic collaboration. We shift behavioural alignment away from model parameters and show that reliable device execution can be achieved by enforcing constraints at runtime through tool-mediated schemas. As a result, devices act as first-class agents, each reasoning over a formal state schema through a constraint-enforcing tool interface. Combined with a lightweight orchestration layer that enables agents to decide when to participate and engage in shared dialogue, we show emergent multi-device collaboration, where coherent responses arise from the composition of independently valid device behaviours rather than explicit coordination policies. Across individual and collaborative tasks, agents respect device constraints \~90% of the time and interpret user input with \~75% semantic accuracy, supporting robust and naturalistic control in everyday environments.
