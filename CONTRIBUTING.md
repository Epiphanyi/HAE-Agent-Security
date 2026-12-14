# Contributing

Suggest a paper or correction with:

1. Full title, authors, arXiv ID / DOI and primary URL.
2. First-public date and official publication / acceptance evidence, if available.
3. L1 / L2 / L3 relevance, the protected boundary and one source-supported contribution.
4. Attributable code / benchmark URL, when available.
5. Any inherited-mechanism limitation, scope exception, version relationship or withdrawal.

Edit `data/papers.json`, the canonical catalogue. Do not add the same work again after conference acceptance. Distinguish Findings, workshops, main tracks and preprints. Do not copy unverified venue or popularity claims from aggregators.

Run these from the repository root:

```sh
python scripts/build.py
python scripts/validate.py
python -m http.server 8000 --directory docs
```

Commit generated Markdown, CSV, BibTeX and site data together. Update dates when checking new evidence; do not merely change dates to make an older check appear current.

The public paper PDF is preserved independently. Do not replace it with a marked draft or unpublished revision as a side effect of a catalogue change.
