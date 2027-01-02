---
title: "ReportSection"
kind: struct
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Services/ReportService.swift#L47-L57"
---

Una sezione della relazione (File originale, Esperimenti video, Qualità, Audio): paragrafi scritti da CodecLab con i valori misurati e, se serve, una tabella.

```swift
struct ReportSection: Identifiable
```

## Proprietà

### <a id="title" href="#title">`title`</a>

```swift
let title: String
```

Il titolo, che fa anche da identificativo.

### <a id="paragraphs" href="#paragraphs">`paragraphs`</a>

```swift
var paragraphs: [String] = []
```

I paragrafi, composti da CodecLab: frasi già pronte con i valori calcolati, quindi sempre esatte.

### <a id="tables" href="#tables">`tables`</a>

```swift
var tables: [ReportTable] = []
```

Le tabelle, dopo i paragrafi: poche, solo dove aiutano a leggere.

### <a id="id" href="#id">`id`</a>

```swift
var id: String { get }
```

Il titolo della sezione.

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

- `struct` [`ReportTable`](/CodecLab/it/reporttable/)

  Una tabella della relazione, per esempio il VMAF per bitrate obiettivo, con la sua versione in Markdown.
