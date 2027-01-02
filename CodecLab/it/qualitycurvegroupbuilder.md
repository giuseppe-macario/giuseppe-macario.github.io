---
title: "QualityCurveGroupBuilder"
description: "La costruzione dei gruppi di curve: raggruppa le analisi salvate per video e spezzone e, per ogni esperimento, usa la più recente."
kind: enum
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Views/Charts.swift#L174-L262"
---

La costruzione dei gruppi di curve a partire dalle analisi salvate: raggruppa le analisi per video e spezzone e, per ogni esperimento, usa l'analisi più recente.

```swift
enum QualityCurveGroupBuilder
```

## Metodi di tipo

### <a id="build(results:experiments:metric:)" href="#build(results:experiments:metric:)">`build(results:experiments:metric:)`</a>

```swift
static func build(
    results: [VideoQualityAnalysisResult],
    experiments: [EncodingExperiment],
    metric: QualityCurveMetric
) -> [QualityCurveGroup]
```

Raggruppa le analisi per file originale e spezzone e ne ricava i punti delle curve.

Per ogni esperimento vale l'analisi più recente. Le analisi senza bitrate effettivo o senza valore della metrica non danno punti.

#### Parametri

- `results`

  Le analisi.

- `experiments`

  Gli esperimenti, per risalire al file originale.

- `metric`

  La metrica dell'asse verticale.

#### Restituisce

I gruppi, in ordine di nome.

## Vedi anche

### Curve, BD-rate e relazione

- `struct` [`QualityCurvePoint`](/CodecLab/it/qualitycurvepoint/)

  Un punto della curva qualità/bitrate: una codifica analizzata, con il suo bitrate effettivo e il valore della metrica scelta.

- `struct` [`QualityCurveGroup`](/CodecLab/it/qualitycurvegroup/)

  Le analisi di uno stesso video originale e dello stesso spezzone, con i punti delle loro curve.

- `enum` [`QualityCurveMetric`](/CodecLab/it/qualitycurvemetric/)

  La metrica sull'asse verticale della curva qualità/bitrate: VMAF medio, PSNR medio della luminanza o SSIM medio.

- `enum` [`BDRate`](/CodecLab/it/bdrate/)

  Il BD-rate (Bjøntegaard Delta rate): di quanto bitrate in più o in meno ha bisogno una configurazione rispetto a un'altra per ottenere la stessa qualità.

- `enum` [`QualityInsights`](/CodecLab/it/qualityinsights/)

  I due giudizi della relazione sulla qualità, volutamente semplici: la classifica delle configurazioni per VMAF medio e la codifica migliore tra quelle provate.

- `enum` [`ReportBuilder`](/CodecLab/it/reportbuilder/)

  La scrittura della relazione a partire dai dati salvati: tutto il testo è composto da CodecLab con i valori misurati.

- `struct` [`AnalysisReport`](/CodecLab/it/analysisreport/)

  La relazione su un file originale: il riassunto, in italiano, di tutto il lavoro fatto su quel file.

- `struct` [`ReportSection`](/CodecLab/it/reportsection/)

  Una sezione della relazione (File originale, Esperimenti video, Qualità, Audio): paragrafi scritti da CodecLab con i valori misurati e, se serve, una tabella.

- `struct` [`ReportTable`](/CodecLab/it/reporttable/)

  Una tabella della relazione, per esempio il VMAF per bitrate obiettivo, con la sua versione in Markdown.
