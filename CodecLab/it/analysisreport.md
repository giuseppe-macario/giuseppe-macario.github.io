---
title: "AnalysisReport"
kind: struct
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Services/ReportService.swift#L63-L104"
---

La relazione su un file originale: il riassunto, in italiano, di tutto il lavoro fatto su quel file.

```swift
struct AnalysisReport
```

## Panoramica

Si legge nella sezione Relazioni e si può copiare o salvare in Markdown. Contiene le sezioni e, in fondo, la codifica migliore tra quelle provate con il criterio usato per sceglierla.

## Proprietà

### <a id="sourcename" href="#sourcename">`sourceName`</a>

```swift
let sourceName: String
```

Il nome del file originale.

### <a id="createdat" href="#createdat">`createdAt`</a>

```swift
let createdAt: Date
```

La data di creazione.

### <a id="sections" href="#sections">`sections`</a>

```swift
var sections: [ReportSection]
```

Le sezioni, nell'ordine in cui si leggono.

### <a id="recommendation" href="#recommendation">`recommendation`</a>

```swift
var recommendation: String? = nil
```

La raccomandazione finale, calcolata da CodecLab e messa in evidenza in fondo alla relazione.

### <a id="recommendationcriterion" href="#recommendationcriterion">`recommendationCriterion`</a>

```swift
var recommendationCriterion: String? = nil
```

Il criterio con cui è stata scelta la codifica migliore, in un paragrafo a parte e con meno risalto; `nil` se nessuna codifica raggiunge la soglia (la scelta è allora la più alta, e lo dice già la raccomandazione).

### <a id="markdown" href="#markdown">`markdown`</a>

```swift
var markdown: String { get }
```

La relazione in Markdown, per copiarla o salvarla.

## Vedi anche

### Curve, BD-rate e relazione

- `struct` [`QualityCurvePoint`](/CodecLab/it/qualitycurvepoint/)

  Un punto della curva qualità/bitrate: una codifica analizzata, con il suo bitrate effettivo e il valore della metrica scelta.

- `struct` [`QualityCurveGroup`](/CodecLab/it/qualitycurvegroup/)

  Le analisi di uno stesso video originale e dello stesso spezzone, con i punti delle loro curve.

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

- `struct` [`ReportSection`](/CodecLab/it/reportsection/)

  Una sezione della relazione (File originale, Esperimenti video, Qualità, Audio): paragrafi scritti da CodecLab con i valori misurati e, se serve, una tabella.

- `struct` [`ReportTable`](/CodecLab/it/reporttable/)

  Una tabella della relazione, per esempio il VMAF per bitrate obiettivo, con la sua versione in Markdown.
