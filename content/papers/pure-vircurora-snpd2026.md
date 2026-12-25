---
title: "Vir-Curora: Prototyping a Bilingual Retrieval-Augmented Virtual Curator from Oral Interviews at a Cultural Heritage Site"
date: 2026-08 # PDFファイル名の年月
type: international
status: in-press
authors: Phasit Ruangmak, Taito Yoshimura, Hirotaka Tsutsui, Eriko Ozaki, Pattara Leelaprute, Yuki Matsuda
venue: 34th IEEE/ACIS International Conference on Software Engineering, Artificial Intelligence, Networking and Parallel/Distributed Computing (SNPD '26)
conferences:
  - SNPD2026
keywords:
  - Large Language Models
  - Local LLM
  - Museum
organizations:
  - ohara-house-katalyzer
  - okayama-prefectural-kurashiki-seiryo-senior-high-school
pdf: https://cocolab.jp/publication/files/202608_SNPD_Pure.pdf
image: ../images/pure-vircurora-snpd2026.webp
bibtex: |
  @inproceedings{bib:pure_VirCurora_SNPD2026,
    author={Ruangmak, Phasit and Yoshimura, Taito and Tsutsui, Hirotaka and Ozaki, Eriko and Leelaprute, Pattara and Matsuda, Yuki},
    title={{Vir-Curora: Prototyping a Bilingual Retrieval-Augmented Virtual Curator from Oral Interviews at a Cultural Heritage Site}},
    booktitle={34th IEEE/ACIS International Conference on Software Engineering, Artificial Intelligence, Networking and Parallel/Distributed Computing (SNPD '26)},
    year={2026},
    doi={},
    url={}
  }
---

## Abstract

Cultural heritage sites preserve rich curatorial knowledge that is often transmitted through expert curators but remains difficult to reuse digitally, especially across languages. This paper presents Vir-Curora, a prototype bilingual virtual curator for Ohara House Katalyzer in Kurashiki, Japan. The system transforms Japanese oral interviews with on-site curators into structured knowledge units for retrieval-augmented generation. Each unit is linked to hierarchical spatial and object metadata, enabling retrieval to be scoped according to the visitor's current location or selected artifact. Vir-Curora combines a local vector store, bilingual embeddings, and a locally served language model to provide grounded responses in Japanese and English through a browser-based conversational interface. To reduce hallucination risk, the system applies source-grounded prompting and abstention behavior when retrieved context is insufficient. Preliminary automated and manual evaluations indicate that the prototype can provide faithful responses while revealing remaining challenges in knowledge-base coverage, response latency, citation presentation, and language consistency. This work demonstrates a practical pipeline for converting curator interviews into a context-aware conversational learning resource for cultural heritage sites.
