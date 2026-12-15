---
layout: archive
title: "Software & interactive tools"
permalink: /software/
author_profile: true
---

I develop tools for quantitative methods, metascience, and evidence synthesis. My aim is to make research workflows more transparent, accessible, and reproducible.

## AI p-hacking sandbox

An interactive R Shiny application accompanying my research on AI-assisted statistical decision-making. Users can generate and replay AI-selected analysis paths, and examine how different selections influence statistical results using simulated data and datasets from published studies.

[Open the sandbox](https://quantpsych.shinyapps.io/aiphack/) · [Project repository](https://github.com/wnk4242/AI-phacking) · [Preregistration](https://osf.io/79wyj/overview)

![Interactive AI p-hacking sandbox showing experiment results and a selected analysis path]({{ site.baseurl }}/images/projects/ai-sandbox.webp)

## CoviExtract (Study Extraction Dashboard)

A Python dashboard using multiple AI agents to extract data from full-text papers for systematic reviews and meta-analyses. Two agents independently extract information according to a review-specific codebook, recording the supporting text and page references. A third agent checks both reports against the paper, including cases where the extractors agree. Reviewers inspect discrepancies and supporting evidence before making final decisions.

[Source code, documentation, and demo](https://github.com/wnk4242/CoviExtract)

![CoviExtract comparing two independent extractions for a fictional demonstration study]({{ site.baseurl }}/images/projects/coviextract.webp)

## CoviPanel

An AI-assisted browser extension for title and abstract screening in Covidence. It combines flexible navigation, progress tracking, keyword highlighting, and AI-generated screening recommendations while allowing researchers to make their own inclusion decisions.

<p><img src="{{ site.baseurl }}/images/mainpanelorig.png" width="180" alt="CoviPanel browser extension interface" /> <img src="{{ site.baseurl }}/images/water5s.gif" width="180" alt="An alternative CoviPanel visual theme" /></p>

[Source code and installation tutorials](https://github.com/wnk4242/CoviPanel)

## CoviPanel-CLI

A Windows command-line application for AI-assisted title and abstract screening. Researchers can define review-specific eligibility criteria, prepare recommendations in batches, review and revise decisions, and explicitly confirm their submission to Covidence. The application retains original AI responses and researcher edits separately and supports resumable screening sessions.

[Source code and documentation](https://github.com/wnk4242/CoviPanel-CLI)

![CoviPanel-CLI reviewing a fictional abstract, recommendation, and rationale]({{ site.baseurl }}/images/projects/covipanel-cli.webp)

## Living Systematic Review Manager

A Streamlit prototype for managing living systematic review projects and importing and organizing successive search results.

[Project repository](https://github.com/wnk4242/LivSysRev)

## Interactive apps for replication research

- [Anatomy of Replication Success](https://quantpsych.shinyapps.io/AnatomyofReplicationSuccess/): visualizes the four categories of replication outcomes under different original-study and replication designs.
- [Replication Success Probability Model](https://quantpsych.shinyapps.io/RepSuccessModel/): explores the probability of each replication outcome as study-level factors vary.
- [Original-study bias simulator](https://quantpsych.shinyapps.io/original_pvalue_visual/): visualizes how p-hacking and publication bias affect original-study results.
- [Replication curves](https://quantpsych.shinyapps.io/ReplicationCurve/): compares the performance of evidence synthesis methods under different research designs.
- [ROC curve explorer](https://quantpsych.shinyapps.io/ROCurve/): compares the ability of methods to distinguish null and non-null effects.
- [Simulation analysis suite](https://quantpsych.shinyapps.io/SimulationAnalysis/): models simulation outcomes and visualizes predicted values across design conditions.
- [Replication outcome pie chart explorer](https://quantpsych.shinyapps.io/piechartmetrics/): compares the distribution of replication outcomes across methods.

[Replication study source code](https://github.com/wnk4242/AnatomyofDirectReplications) · [Shiny app suite](https://github.com/wnk4242/Shiny_MetaBayes)

## Statistical programming resources

- [Conducting meta-analyses of proportions in R](https://github.com/wnk4242/meta-analysis-of-proportion): code accompanying my published methodological tutorial.
- [Interactive R learning tool](https://quantpsych.shinyapps.io/coding/): a Shiny/learnr demonstration of how R can be used to build interactive educational resources ([source code](https://github.com/wnk4242/ShinyEduTool)).
- [GPT Data Collector](https://github.com/wnk4242/GPTdataCollector): a Python workflow for collecting and organizing structured model responses for research and evaluation.

[More projects on GitHub](https://github.com/wnk4242)
