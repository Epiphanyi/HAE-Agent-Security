<div align="center">

<img src="assets/hae-banner.svg" width="100%" alt="HAE · From Thinker to Society — Agent Security Research Library">

**Cognitive integrity → execution authority → collective resilience**

[![Paper](https://img.shields.io/badge/arXiv-2603.07496-8b443e?style=flat-square)](https://arxiv.org/abs/2603.07496)
[![Records](https://img.shields.io/badge/curated_records-{{total}}-244f62?style=flat-square)](papers/README.md)
[![New](https://img.shields.io/badge/new_studies-{{new_additions}}-367d78?style=flat-square)](papers/2025-2026-update.md)
[![Updated](https://img.shields.io/badge/curated-2026--12--11-706183?style=flat-square)](CHANGELOG.md)

[**Read the survey**](https://arxiv.org/abs/2603.07496) · [**Launch the explorer ↗**](https://epiphanyi.github.io/HAE-Agent-Security/) · [**Browse all records**](papers/README.md) · [**2025–2026 additions**](papers/2025-2026-update.md)

</div>

---

## From Thinker to Society

This repository accompanies **[From Thinker to Society: Security in Hierarchical Autonomy Evolution of AI Agents](https://arxiv.org/abs/2603.07496)**. The Hierarchical Autonomy Evolution (**HAE**) framework organizes security analysis by cognition, delegated external authority, and inter-agent dependence.

The companion library extends the manuscript's **127-reference bibliography** with **{{new_additions}} newly curated technical studies** from 2025–2026. **{{new_since_feb_2026}} additions have verified first-public dates on or after 1 February 2026**. New library records are separate from the manuscript's claims and citations.

<table>
<tr><th align="left" width="33%">L1 · THE THINKER</th><th align="left" width="33%">L2 · THE DOER</th><th align="left" width="33%">L3 · THE SOCIETY</th></tr>
<tr><td><strong>Cognitive autonomy</strong><br>Perception, reasoning, plans and private memory.<br><br>Injection · jailbreaks · memory poisoning · reasoning oversight</td><td><strong>Execution autonomy</strong><br>Privileged interfaces and external effects.<br><br>MCP · skills · web / computer use · authorization · verification</td><td><strong>Collective autonomy</strong><br>Messages, shared state and coupled progress.<br><br>Collusion · infection · availability · cascades · compositional privacy</td></tr>
<tr><td><a href="papers/L1.md">Explore cognitive security →</a></td><td><a href="papers/L2.md">Explore execution security →</a></td><td><a href="papers/L3.md">Explore collective security →</a></td></tr>
</table>

> **How to read HAE.** Tiers describe operational scope, not a ranking of intelligence. A simple tool caller may expose L2 authority; a group of simple agents may expose L3 dependencies. We distinguish a threat's **primary origin** from its **downstream propagation path**.

<details>
<summary><strong>View the framework</strong></summary>

![HAE framework](figures/fig_hae.jpg)

</details>

## The 2025–2026 update

| What changed | Evidence and access |
|:--|:--|
| **{{new_additions}} new technical studies** | [Contributions, authors and sources](papers/2025-2026-update.md) |
| **{{new_published_or_accepted}} additions with independently verified publication / acceptance** | Official proceedings, publishers, conference programmes or OpenReview venue records; [definitions](CURATION.md) |
| **{{new_ccf_ab}} additions at verified CCF A/B venues** | 2026 venue list; Findings and workshops do **not** inherit the parent main-conference grade |
| **{{publication_status_checks}} existing-paper status checks** | [Publication updates and corrections](papers/PUBLICATION_UPDATES.md) |
| **Traceable, reusable records** | [JSON](data/papers.json) · [CSV](data/papers.csv) · [BibTeX](data/papers.bib) |

We prioritize explicit threat assumptions, substantive technical contributions and reusable evaluation. Frontier preprints remain clearly labeled. No citation counts, popularity rankings or journal quartiles are invented.

### Selected entry points

{{spotlights}}

## Research map

| Boundary | Attacks and failure modes | Controls and evaluation |
|:--|:--|:--|
| **L1** | Instruction–data confusion; poisoned memory / retrieval; covert reasoning; contextual disclosure | Channel separation; memory governance; CoT monitoring; integrity / privacy evaluation |
| **L2** | Tool hijacking; MCP / skill supply chains; unsafe trajectories; unauthorized effects | Capability / provenance controls; isolation; stateful policy enforcement; agent sandboxes |
| **L3** | Peer manipulation; collusion; infection; blocking cascades; compositional leakage | Trust and topology controls; joint auditing; containment / recovery; population evaluation |

**Metrics require context.** Before comparing outcomes, check the model, task, granted privileges, attacker budget, stopping rule and denominator.

<details>
<summary><strong>Explore the three threat landscapes</strong></summary>

### L1 · Cognitive autonomy
![L1 architecture and threats](figures/L1.jpg)

### L2 · Execution autonomy
![L2 architecture and threats](figures/L2.jpg)

### L3 · Collective autonomy
![L3 architecture and threats](figures/L3.jpg)

</details>

## Browse and reuse

- [**Complete catalogue**](papers/README.md) · [**New additions**](papers/2025-2026-update.md) · [**Publication updates**](papers/PUBLICATION_UPDATES.md)
- [**Selection policy**](CURATION.md) · [**Contribution guide**](CONTRIBUTING.md) · [**Interactive explorer ↗**](https://epiphanyi.github.io/HAE-Agent-Security/) · [**Local preview guide**](docs/README.md)

The source of truth is [`data/papers.json`](data/papers.json). Markdown, CSV, BibTeX and website data are generated from it. A record can carry several tier tags; tier totals overlap.

## Cite the survey

```bibtex
@misc{zhang2026thinkersociety,
  title = {From Thinker to Society: Security in Hierarchical Autonomy Evolution of AI Agents},
  author = {Xiaolei Zhang and Lu Zhou and Xiaogang Xu and Jiafei Wu and Tianyu Du and Heqing Huang and Hao Peng and Zhe Liu},
  year = {2026},
  eprint = {2603.07496},
  archivePrefix = {arXiv},
  primaryClass = {cs.CR},
  url = {https://arxiv.org/abs/2603.07496}
}
```

**Contact:** `elinazhang0210@gmail.com` · `lu.zhou@nuaa.edu.cn` · `xiaogangxu00@gmail.com`

<sub>Paper and figure copyrights remain with their authors. Inclusion does not endorse every claim or guarantee deployment safety.</sub>
