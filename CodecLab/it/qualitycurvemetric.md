---
title: "QualityCurveMetric"
kind: enum
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Views/Charts.swift#L12-L64"
---

La metrica sull'asse verticale della curva qualità/bitrate: VMAF medio, PSNR medio della luminanza o SSIM medio.

```swift
enum QualityCurveMetric: String, CaseIterable, Identifiable
```

## Casi

### <a id="vmaf" href="#vmaf">`vmaf`</a>

```swift
case vmaf
```

Il VMAF medio.

### <a id="psnry" href="#psnry">`psnrY`</a>

```swift
case psnrY
```

Il PSNR medio della luminanza, in dB.

### <a id="ssim" href="#ssim">`ssim`</a>

```swift
case ssim
```

L'SSIM medio.

## Proprietà

### <a id="id" href="#id">`id`</a>

```swift
var id: String { get }
```

L'identificativo della metrica.

### <a id="title" href="#title">`title`</a>

```swift
var title: String { get }
```

Il nome breve, per il menu.

### <a id="axistitle" href="#axistitle">`axisTitle`</a>

```swift
var axisTitle: String { get }
```

Il titolo dell'asse verticale.

## Metodi

### <a id="value(from:)" href="#value(from:)">`value(from:)`</a>

```swift
func value(from result: VideoQualityAnalysisResult) -> Double?
```

Il valore della metrica in un'analisi.

#### Parametri

- `result`

  L'analisi.

#### Restituisce

Il valore, o `nil` se l'analisi non lo contiene.

### <a id="formatted(_:)" href="#formatted(_:)">`formatted(_:)`</a>

```swift
func formatted(_ value: Double) -> String
```

Il valore con le cifre decimali e l'unità adatte alla metrica, per esempio "93,25", "42,38 dB" o "0,9791".

## Vedi anche

### Curve, BD-rate e relazione

- `struct` [`QualityCurvePoint`](/CodecLab/it/qualitycurvepoint/)

  Un punto della curva qualità/bitrate: una codifica analizzata, con il suo bitrate effettivo e il valore della metrica scelta.

- `struct` [`QualityCurveGroup`](/CodecLab/it/qualitycurvegroup/)

  Le analisi di uno stesso video originale e dello stesso spezzone, con i punti delle loro curve.

- `enum` [`QualityCurveGroupBuilder`](/CodecLab/it/qualitycurvegroupbuilder/)

  La costruzione dei gruppi di curve a partire dalle analisi salvate: raggruppa le analisi per video e spezzone e, per ogni esperimento, usa l'analisi più recente.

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
