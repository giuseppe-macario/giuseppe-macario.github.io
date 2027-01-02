---
title: "ReportTable"
kind: struct
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Services/ReportService.swift#L10-L43"
---

Una tabella della relazione, per esempio il VMAF per bitrate obiettivo, con la sua versione in Markdown.

```swift
struct ReportTable: Equatable
```

## Proprietà

### <a id="title" href="#title">`title`</a>

```swift
var title: String? = nil
```

Il titolo, mostrato sopra la tabella; `nil` se basta quello della sezione.

### <a id="headers" href="#headers">`headers`</a>

```swift
let headers: [String]
```

Le intestazioni delle colonne.

### <a id="rows" href="#rows">`rows`</a>

```swift
let rows: [[String]]
```

Le righe, con una cella per colonna.

### <a id="note" href="#note">`note`</a>

```swift
var note: String? = nil
```

Una nota sotto la tabella, per esempio il significato delle celle.

### <a id="markdown" href="#markdown">`markdown`</a>

```swift
var markdown: String { get }
```

La tabella in Markdown.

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

- `struct` [`AnalysisReport`](/CodecLab/it/analysisreport/)

  La relazione su un file originale: il riassunto, in italiano, di tutto il lavoro fatto su quel file.

- `struct` [`ReportSection`](/CodecLab/it/reportsection/)

  Una sezione della relazione (File originale, Esperimenti video, Qualità, Audio): paragrafi scritti da CodecLab con i valori misurati e, se serve, una tabella.
