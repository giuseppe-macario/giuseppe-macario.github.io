---
title: "QualityCurvePoint"
kind: struct
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Views/Charts.swift#L71-L111"
---

Un punto della curva qualità/bitrate: una codifica analizzata, con il suo bitrate effettivo e il valore della metrica scelta.

```swift
struct QualityCurvePoint: Identifiable
```

## Panoramica

Il punto ricorda anche il bitrate obiettivo: se l'encoder lo ha superato di oltre il 25%, la codifica ha un bitrate troppo alto, si disegna come cerchio vuoto e non entra nel BD-rate né nella relazione.

## Proprietà

### <a id="id" href="#id">`id`</a>

```swift
let id: UUID
```

L'identificativo dell'analisi da cui viene il punto.

### <a id="bitratekbps" href="#bitratekbps">`bitrateKbps`</a>

```swift
let bitrateKbps: Double
```

Il bitrate video effettivo, in kb/s.

### <a id="value" href="#value">`value`</a>

```swift
let value: Double
```

Il valore della metrica.

### <a id="settings" href="#settings">`settings`</a>

```swift
let settings: EncodingSettings
```

Le impostazioni della codifica: da qui la curva del punto e le curve da confrontare nel BD-rate.

### <a id="series" href="#series">`series`</a>

```swift
var series: CurveKey { get }
```

La curva a cui appartiene il punto.

### <a id="seriesname" href="#seriesname">`seriesName`</a>

```swift
var seriesName: String { get }
```

Il nome della curva, mostrato nei grafici ([`curveSeriesName`](/CodecLab/it/encodingsettings/#curveseriesname)).

### <a id="target" href="#target">`target`</a>

```swift
var target: String { get }
```

L'obiettivo della codifica, per esempio "Bitrate obiettivo: 950 kb/s" o "Controllo rate: CRF 23".

### <a id="targetkbps" href="#targetkbps">`targetKbps`</a>

```swift
var targetKbps: Double? { get }
```

Il bitrate obiettivo, in kb/s; `nil` per CRF e QP, che non ne hanno uno.

### <a id="isofftarget" href="#isofftarget">`isOffTarget`</a>

```swift
var isOffTarget: Bool { get }
```

Vero se il bitrate misurato supera l'obiettivo di oltre il 25%.

Succede soprattutto con VideoToolbox, che sotto una certa soglia (diversa per ogni video) non scende: punti con obiettivi diversi finiscono quasi sullo stesso bitrate. Il punto resta nel grafico, perché è una misura vera, ma non entra nel BD-rate.

### <a id="targetdeviationpercent" href="#targetdeviationpercent">`targetDeviationPercent`</a>

```swift
var targetDeviationPercent: Double? { get }
```

Lo scostamento dall'obiettivo in percentuale, per esempio +505; `nil` senza obiettivo.

## Proprietà di tipo

### <a id="offtargettolerance" href="#offtargettolerance">`offTargetTolerance`</a>

```swift
static let offTargetTolerance = 1.25
```

Di quanto il bitrate misurato può superare l'obiettivo prima che sia «troppo alto»: 25%.

## Vedi anche

### Curve, BD-rate e relazione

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

- `struct` [`ReportTable`](/CodecLab/it/reporttable/)

  Una tabella della relazione, per esempio il VMAF per bitrate obiettivo, con la sua versione in Markdown.
