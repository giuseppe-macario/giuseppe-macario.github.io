---
title: "QualityCurveGroup"
kind: struct
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Views/Charts.swift#L161-L170"
---

Le analisi di uno stesso video originale e dello stesso spezzone, con i punti delle loro curve.

```swift
struct QualityCurveGroup: Identifiable
```

## Panoramica

Solo queste sono confrontabili tra loro: ogni gruppo ha il suo grafico in Analisi qualità.

## Proprietà

### <a id="id" href="#id">`id`</a>

```swift
let id: String
```

L'identificativo del gruppo: file originale e spezzone.

### <a id="sourcename" href="#sourcename">`sourceName`</a>

```swift
let sourceName: String
```

Il nome del gruppo: il file originale, con lo spezzone se c'è.

### <a id="points" href="#points">`points`</a>

```swift
let points: [QualityCurvePoint]
```

I punti delle curve: uno per esperimento, dall'analisi più recente.

### <a id="analyses" href="#analyses">`analyses`</a>

```swift
let analyses: [VideoQualityAnalysisResult]
```

Le analisi del gruppo, nell'ordine dei confronti (vedi [`comparisonOrder(_:_:)`](/CodecLab/it/encodingsettings/#comparisonorder%28_:_:%29)).

## Vedi anche

### Curve, BD-rate e relazione

- `struct` [`QualityCurvePoint`](/CodecLab/it/qualitycurvepoint/)

  Un punto della curva qualità/bitrate: una codifica analizzata, con il suo bitrate effettivo e il valore della metrica scelta.

- `enum` [`QualityCurveGroupBuilder`](/CodecLab/it/qualitycurvegroupbuilder/)

  La costruzione dei gruppi di curve a partire dalle analisi salvate: raggruppa le analisi per video e spezzone e, per ogni esperimento, usa l'analisi più recente.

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
