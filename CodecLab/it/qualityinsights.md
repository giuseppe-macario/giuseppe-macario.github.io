---
title: "QualityInsights"
kind: enum
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Services/QualityInsights.swift#L16-L129"
---

I due giudizi della relazione sulla qualità, volutamente semplici: la classifica delle configurazioni per VMAF medio e la codifica migliore tra quelle provate.

```swift
enum QualityInsights
```

## Panoramica

La codifica migliore si sceglie con un solo criterio, dichiarato nella relazione: il bitrate obiettivo più basso a cui almeno una configurazione raggiunge un VMAF medio di 90 e, a quel bitrate, la configurazione con il VMAF più alto. Le codifiche con bitrate troppo alto, oltre il 25% sopra il valore obiettivo, sono escluse da entrambi i giudizi, perché non rappresentano quel bitrate.

## Proprietà di tipo

### <a id="goodvmaf" href="#goodvmaf">`goodVMAF`</a>

```swift
static let goodVMAF = 90.0
```

Il VMAF medio che la relazione considera soddisfacente: è la soglia del criterio della codifica migliore. È una soglia pratica diffusa, non uno standard.

### <a id="bestencodingcriterion" href="#bestencodingcriterion">`bestEncodingCriterion`</a>

```swift
static let bestEncodingCriterion = …
```

Il criterio della codifica migliore, scritto nella relazione.

## Metodi di tipo

### <a id="usablepoints(_:)" href="#usablepoints(_:)">`usablePoints(_:)`</a>

```swift
static func usablePoints(_ points: [QualityCurvePoint]) -> [QualityCurvePoint]
```

I punti utili di una curva: senza le codifiche con bitrate troppo alto, in ordine di bitrate.

Le codifiche con bitrate troppo alto ([`isOffTarget`](/CodecLab/it/qualitycurvepoint/#isofftarget)) non rappresentano il bitrate obiettivo: non entrano né nella classifica né nella scelta.

### <a id="ranking(of:)" href="#ranking(of:)">`ranking(of:)`</a>

```swift
static func ranking(of points: [QualityCurvePoint]) -> [RankedSeries]
```

Le configurazioni dalla migliore alla peggiore per VMAF medio, calcolato sui bitrate obiettivo che tutte hanno provato: così il confronto è alla pari.

Entrano solo le curve a bitrate obiettivo. Le curve CRF e QP non hanno un bitrate obiettivo e non si possono mettere alla pari con le altre; e se le curve a bitrate non hanno nemmeno un bitrate obiettivo in comune, la classifica non si fa: medie prese su bitrate diversi premierebbero semplicemente la curva codificata a bitrate più alti.

#### Parametri

- `points`

  I punti del grafico.

#### Restituisce

La classifica; vuota se non ci sono punti utili o bitrate in comune.

### <a id="hasnocommontargets(_:)" href="#hasnocommontargets(_:)">`hasNoCommonTargets(_:)`</a>

```swift
static func hasNoCommonTargets(_ points: [QualityCurvePoint]) -> Bool
```

Vero se il grafico ha più curve a bitrate obiettivo ma nessun bitrate obiettivo in comune: la relazione lo dice, invece di tacere la classifica.

### <a id="bestencoding(of:)" href="#bestencoding(of:)">`bestEncoding(of:)`</a>

```swift
static func bestEncoding(of points: [QualityCurvePoint]) -> (point: QualityCurvePoint, reachesGoodQuality: Bool)?
```

La codifica migliore tra quelle provate (vedi [`bestEncodingCriterion`](/CodecLab/it/qualityinsights/#bestencodingcriterion)).

Si guarda prima il bitrate obiettivo più basso a cui qualche codifica arriva al VMAF medio di [`goodVMAF`](/CodecLab/it/qualityinsights/#goodvmaf), e lì si prende la codifica con il VMAF più alto. Le codifiche senza bitrate obiettivo (CRF, QP) si ordinano per bitrate misurato. Se nessuna arriva alla soglia, vale la codifica con il VMAF più alto in assoluto.

#### Parametri

- `points`

  I punti del grafico.

#### Restituisce

La codifica e se raggiunge la soglia; `nil` se non ci sono punti utili.

### <a id="shortseriesnames(_:)" href="#shortseriesnames(_:)">`shortSeriesNames(_:)`</a>

```swift
static func shortSeriesNames(_ settings: [EncodingSettings]) -> [CurveKey: String]
```

Un nome breve per ogni curva, per le intestazioni della tabella della relazione: per esempio "H.264 hw" e "HEVC sw".

#### Parametri

- `settings`

  Le impostazioni di una codifica per curva.

#### Restituisce

Il nome breve di ogni curva; vuoto se due curve avrebbero lo stesso nome breve (per esempio stesso codec ed encoder con GOP diversi).

## Struttura <a id="rankedseries" href="#rankedseries">`RankedSeries`</a>

```swift
struct RankedSeries
```

Una configurazione nella classifica.

## Proprietà di RankedSeries

### <a id="rankedseries/series" href="#rankedseries/series">`series`</a>

```swift
let series: CurveKey
```

La curva.

### <a id="rankedseries/settings" href="#rankedseries/settings">`settings`</a>

```swift
let settings: EncodingSettings
```

Le impostazioni di una sua codifica (codec, profilo, encoder…).

### <a id="rankedseries/meanvmaf" href="#rankedseries/meanvmaf">`meanVMAF`</a>

```swift
let meanVMAF: Double
```

Il VMAF medio sui bitrate considerati.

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

- `enum` [`ReportBuilder`](/CodecLab/it/reportbuilder/)

  La scrittura della relazione a partire dai dati salvati: tutto il testo è composto da CodecLab con i valori misurati.

- `struct` [`AnalysisReport`](/CodecLab/it/analysisreport/)

  La relazione su un file originale: il riassunto, in italiano, di tutto il lavoro fatto su quel file.

- `struct` [`ReportSection`](/CodecLab/it/reportsection/)

  Una sezione della relazione (File originale, Esperimenti video, Qualità, Audio): paragrafi scritti da CodecLab con i valori misurati e, se serve, una tabella.

- `struct` [`ReportTable`](/CodecLab/it/reporttable/)

  Una tabella della relazione, per esempio il VMAF per bitrate obiettivo, con la sua versione in Markdown.
