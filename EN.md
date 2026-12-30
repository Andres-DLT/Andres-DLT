# Andrés · AI Engineer

[Interactive portfolio](https://andres-dlt.github.io/?lang=en) · [Panel de proyectos en español](https://andres-dlt.github.io/?lang=es) · [Portfolio source and maintenance](https://github.com/Andres-DLT/Andres-DLT.github.io#readme)

I develop new AI systems. I use small language models and search engines to study **what changes a prediction and how much it costs to improve it**. You can explore my experiments in a browser and reproduce them with Python and JavaScript.

[Full profile](https://github.com/Andres-DLT/Andres-DLT#readme) · [All 22 projects and live demos](https://github.com/Andres-DLT/Andres-DLT#portfolio)

## Research and engineering

My work in **biotechnology and health** includes research on the role of **epigenetics in cancer and aging**. I also contribute to **quantum cryptography** projects.

I build **web products and mobile apps** and design the **software architecture and infrastructure** behind them. [Hafek](https://hafek.web.app/es) shows how I share a codebase across the web and Android. [TaskFlow](https://github.com/Andres-DLT/taskflow) shows how I define infrastructure with Terraform and automate deployments.

## When does a wider search stop helping?

I implemented HNSW in [Vector Atlas](https://andres-dlt.github.io/vector-atlas-3d/) and compared it with exhaustive search on 3,000 synthetic queries across three datasets. On the semantic atlas, raising `efSearch` from 8 to 72 took **2.62 times as many distance evaluations** per query (49.34 versus 129.51) with the same 100% Recall@8. On the spiral, raising it from 8 to 12 changed mean recall from 99.99% to 100.00% at two decimal places. [Results and limitations](https://github.com/Andres-DLT/vector-atlas-3d/blob/main/experiments/README.md)

![Distance evaluations per query for 1,000 synthetic atlas queries. Exhaustive search takes 160 evaluations.](atlas.svg)

These counts measure computational work. Latency depends on the hardware and implementation. The queries are noisy versions of indexed vectors. [Read the benchmark](https://github.com/Andres-DLT/vector-atlas-3d/blob/main/experiments/recall.mjs) or reproduce it with Node.js 22 or 24.

```sh
git clone --depth 1 https://github.com/Andres-DLT/vector-atlas-3d.git
cd vector-atlas-3d
node experiments/recall.mjs
```

## Language experiments

- **[Micro-GPT](https://andres-dlt.github.io/micro-gpt-cristal/)** · Trace a variable through a Transformer with Logit Lens, then patch activations to test a causal hypothesis. [Python and JavaScript implementations](https://github.com/Andres-DLT/micro-gpt-cristal)
- **[Folio](https://folio-rag-andres-dlt.streamlit.app/)** · Character fragments improved top-one page retrieval from 17/22 to 19/22. Correct abstentions fell from 4/5 to 3/5 on the small unanswerable subset. [Evaluation data](https://github.com/Andres-DLT/folio-rag/tree/main/evaluacion)
