---
layout: archive
title: "Research"
permalink: /research/
author_profile: true
---

My research centers on the credibility of scientific findings and the methodological decisions that shape them.

- [AI-assisted statistical analysis and p-hacking](#ai-assisted-statistical-analysis-and-p-hacking)
- [Research replicability](#research-replicability)
- [Meta-analysis and evidence synthesis](#meta-analysis-and-evidence-synthesis)
- [Generative AI for education](#generative-ai-for-education)

## AI-assisted statistical analysis and p-hacking

### Can ChatGPT facilitate p-hacking in educational research?

As researchers increasingly delegate statistical decisions to large language models (LLMs), I am interested in whether these models select different procedures depending on the results a researcher wants to obtain, and whether preregistration can reduce this tendency.

In two preregistered experiments, GPT models choose from a standardized menu of statistical procedures. In the first, they select an entire analysis path without statistical feedback. In the second, they select one procedure at a time and receive the resulting statistical output before making the next decision. The experiments vary task instructions and whether a preregistered analysis plan is provided. Our analyses examine questionable procedure selection, adherence to the preregistered plan, and the statistical consequences of the resulting analysis paths.

Across the three GPT models studied, none selected a p-hacking procedure under minimal guidance. Instructions seeking favorable results increased the tendency to select these procedures, while the effect of supplying a preregistered plan varied by model and instruction. For GPT-5.6-sol in the sequential experiment with a preregistered plan, the proportion of trials reporting at least one statistically significant result increased from 8.0% under minimal guidance to 52.7% under enhanced significance seeking, despite a true null treatment effect.

This work was accepted as a poster for AERA 2027. I developed an interactive **AI p-hacking sandbox** that lets users generate and replay AI-selected analysis paths and explore their statistical consequences.

[Project repository](https://github.com/wnk4242/AI-phacking) · [Preregistration](https://osf.io/79wyj/overview) · [AI p-hacking sandbox (Shiny app)](https://quantpsych.shinyapps.io/aiphack/)

## Research replicability

### Evaluating multi-lab direct replications using meta-analytic Bayes factors

Agreement between an original result and its replication studies does not necessarily mean that both results are correct. My doctoral research develops a classification framework that distinguishes true and false replication successes and failures according to the known underlying effect in simulated studies.

I conducted a large-scale Monte Carlo simulation to compare three meta-analytic Bayes factor methods with fixed-effect and random-effects meta-analysis under varying original-study bias, sample sizes, underlying effect sizes, and replication designs. The results show important differences in sensitivity to genuine effects and the ability to rule out spurious effects. Original-study bias can also increase the proportion of apparent replication successes that are false when the underlying effect is null.

![Conceptual illustration of the influence of bias on replication outcomes]({{ site.baseurl }}/images/biasing%20mechanism%20rep%20outcome%20class.png)

[Preprint](https://osf.io/preprints/psyarxiv/a42c6_v2) · [Simulation code and documentation](https://github.com/wnk4242/AnatomyofDirectReplications) · [Replication framework app](https://quantpsych.shinyapps.io/AnatomyofReplicationSuccess/) · [Probability model app](https://quantpsych.shinyapps.io/RepSuccessModel/)

Additional [meta-analytic Bayes factor Shiny apps](https://github.com/wnk4242/Shiny_MetaBayes) visualize original-study bias and performance across replication designs.

### Statistical power and the credibility of research findings in educational psychology

Low statistical power can compromise the credibility of research findings, particularly when publication bias favors statistically significant results. I examined the statistical power of studies included in meta-analyses published in five major educational psychology journals. The estimated median retrospective power in standardized mean difference meta-analyses was approximately 31%, highlighting the need for better-powered studies and careful interpretation of the evidence base.

[Working paper]({{ site.baseurl }}/files/power%20paper.pdf) · [Modern Modeling Methods conference poster]({{ site.baseurl }}/files/M3-2.pdf)

### Effect size, heterogeneity, and power of direct replications

Between-study heterogeneity is an important but often overlooked consideration when planning multi-lab replications. My simulation research examines how publication bias and p-hacking can distort the relationship between effect size and heterogeneity, and why this matters for planning replication studies.

![Simulation results illustrating the relationship between effect size and heterogeneity]({{ site.baseurl }}/images/complex_relation.png)

[AERA 2024 poster](https://aera24-aera.ipostersessions.com/?s=8C-A3-3D-B1-3C-88-5E-CB-83-7D-3D-0C-C3-0A-CA-A7) · [Working paper]({{ site.baseurl }}/files/heterogeneity%20paper.pdf)

## Meta-analysis and evidence synthesis

### Conducting meta-analyses of proportions in R

Meta-analyses of proportions are widely used in epidemiology, medicine, public health, and other fields to estimate the prevalence of a condition. My tutorial provides step-by-step guidance for conducting these meta-analyses in R and discusses methodological decisions that may lead to biased estimates and misleading conclusions.

Wang, N. (2023). Conducting meta-analyses of proportions in R. *Journal of Behavioral Data Science*, 3(2), 1–63.

[Published article](https://www.researchgate.net/publication/375451196_Conducting_Meta-analyses_of_Proportions_in_R) · [R code](https://github.com/wnk4242/meta-analysis-of-proportion) · [Video walkthrough](https://www.youtube.com/watch?v=2wbXTFvaRnM&t=764s)

### Systematic review methodology and software

I collaborate with researchers across disciplines on systematic reviews and meta-analyses. My current collaborations include a systematic review and meta-analysis of math-related emotions in K–12 education and a meta-analysis of the prevalence of malocclusion across populations. I am also interested in evaluating the use of AI for study screening and data extraction, especially how independent judgments, source verification, and human review can be combined to make these workflows more transparent.

See my [research software](/software/) page for **CoviPanel**, **CoviPanel-CLI**, and **CoviExtract**.

## Generative AI for education

My collaborative research examines whether LLMs can evaluate conversational appropriateness in second-language learning. We compare human and ChatGPT ratings of appropriate and inappropriate responses across everyday social scenarios to understand where the models' judgments agree with or differ from human ratings.

I presented this work at the International Conference on Pragmatics and Language Learning in 2024.

[Five-minute presentation](https://drive.google.com/file/d/1F6_0KOGe7-sB9vEN5HcJZHvz-9sK_rPr/preview)
