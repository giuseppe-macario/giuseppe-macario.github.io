---
title: "VideoQualityAnalysisResult"
kind: struct
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Models/QualityAnalysis.swift#L164-L316"
---

Il risultato di un'analisi della qualità: quanto il video codificato è fedele all'originale.

```swift
struct VideoQualityAnalysisResult: Identifiable, Codable
```

## Panoramica

Contiene le medie di VMAF, PSNR e SSIM, le statistiche del VMAF per fotogramma (minimo, fotogramma peggiore), il bitrate effettivo, la struttura dei fotogrammi e una copia delle impostazioni di codifica, così il risultato resta leggibile anche se l'esperimento cambia.

I valori di ogni fotogramma (VMAF, dimensioni, tipi) non stanno qui ma in un file a parte ([`AnalysisFrameData`](/CodecLab/it/analysisframedata/), salvato da [`FrameDataStore`](/CodecLab/it/framedatastore/)), letto solo quando si apre il grafico lungo il video: così l'elenco delle analisi resta piccolo anche con video lunghi.

## Inizializzatori

### <a id="init(experiment:report:plan:originalframecount:outputframecount:analysisdurationseconds:outputfilesizebytes:videobitratebitspersecond:frametypesummary:framespersecond:)" href="#init(experiment:report:plan:originalframecount:outputframecount:analysisdurationseconds:outputfilesizebytes:videobitratebitspersecond:frametypesummary:framespersecond:)">`init(experiment:report:plan:originalFrameCount:outputFrameCount:analysisDurationSeconds:outputFileSizeBytes:videoBitrateBitsPerSecond:frameTypeSummary:framesPerSecond:)`</a>

```swift
init(
    experiment: EncodingExperiment,
    report: VMAFReport,
    plan: VMAFPlan = VMAFPlan(model: VMAFPlan.defaultModel, scaledWidth: nil, scaledHeight: nil),
    originalFrameCount: Int? = nil,
    outputFrameCount: Int? = nil,
    analysisDurationSeconds: Double,
    outputFileSizeBytes: Int64? = nil,
    videoBitrateBitsPerSecond: Int64? = nil,
    frameTypeSummary: VideoFrameTypeSummary? = nil,
    framesPerSecond: Double? = nil
)
```

Crea il risultato di un'analisi appena conclusa.

#### Parametri

- `experiment`

  L'esperimento analizzato.

- `report`

  Il rapporto di libvmaf.

- `plan`

  Il modello VMAF e l'eventuale ingrandimento usati.

- `originalFrameCount`

  Il numero di fotogrammi dell'originale.

- `outputFrameCount`

  Il numero di fotogrammi del video codificato.

- `analysisDurationSeconds`

  Il tempo impiegato, in secondi.

- `outputFileSizeBytes`

  La dimensione del video codificato, in byte.

- `videoBitrateBitsPerSecond`

  Il bitrate effettivo della traccia video.

- `frameTypeSummary`

  Quanti fotogrammi I, P e B contiene il video codificato.

- `framesPerSecond`

  Il frame rate del video codificato.

### <a id="init(from:)" href="#init(from:)">`init(from:)`</a>

```swift
init(from decoder: Decoder) throws
```

## Proprietà

### <a id="id" href="#id">`id`</a>

```swift
let id: UUID
```

L'identificativo dell'analisi.

### <a id="experimentid" href="#experimentid">`experimentID`</a>

```swift
let experimentID: UUID
```

L'esperimento analizzato.

### <a id="outputfilename" href="#outputfilename">`outputFileName`</a>

```swift
let outputFileName: String
```

Il nome del file codificato al momento dell'analisi.

### <a id="analyzedat" href="#analyzedat">`analyzedAt`</a>

```swift
let analyzedAt: Date
```

La data dell'analisi.

### <a id="analysisdurationseconds" href="#analysisdurationseconds">`analysisDurationSeconds`</a>

```swift
let analysisDurationSeconds: Double
```

Il tempo impiegato per l'analisi, in secondi, escluse le pause.

### <a id="originalframecount" href="#originalframecount">`originalFrameCount`</a>

```swift
let originalFrameCount: Int?
```

Il numero di fotogrammi dell'originale (o dello spezzone).

### <a id="outputframecount" href="#outputframecount">`outputFrameCount`</a>

```swift
let outputFrameCount: Int?
```

Il numero di fotogrammi del video codificato.

### <a id="outputfilesizebytes" href="#outputfilesizebytes">`outputFileSizeBytes`</a>

```swift
let outputFileSizeBytes: Int64?
```

La dimensione del video codificato, in byte.

### <a id="videobitratebitspersecond" href="#videobitratebitspersecond">`videoBitrateBitsPerSecond`</a>

```swift
let videoBitrateBitsPerSecond: Int64?
```

Il bitrate effettivo della traccia video codificata, in bit al secondo: l'ascissa delle curve.

### <a id="encodingsettings" href="#encodingsettings">`encodingSettings`</a>

```swift
let encodingSettings: EncodingSettings
```

Una copia delle impostazioni di codifica, conservata insieme al risultato.

### <a id="frametypesummary" href="#frametypesummary">`frameTypeSummary`</a>

```swift
let frameTypeSummary: VideoFrameTypeSummary?
```

Quanti fotogrammi I, P e B contiene il video codificato.

### <a id="comparedframecount" href="#comparedframecount">`comparedFrameCount`</a>

```swift
let comparedFrameCount: Int
```

Il numero di fotogrammi confrontati.

### <a id="summary" href="#summary">`summary`</a>

```swift
let summary: QualityMetricSummary
```

Le medie di VMAF, PSNR-Y e SSIM.

### <a id="vmafframecount" href="#vmafframecount">`vmafFrameCount`</a>

```swift
let vmafFrameCount: Int
```

Il numero di valori di VMAF per fotogramma (salvati in [`AnalysisFrameData`](/CodecLab/it/analysisframedata/)).

### <a id="vmafminimum" href="#vmafminimum">`vmafMinimum`</a>

```swift
let vmafMinimum: Double?
```

Il VMAF del fotogramma peggiore.

### <a id="worstframeindex" href="#worstframeindex">`worstFrameIndex`</a>

```swift
let worstFrameIndex: Int?
```

Il fotogramma con il VMAF più basso (contato dall'inizio del video o dello spezzone).

### <a id="vmafat1080p" href="#vmafat1080p">`vmafAt1080p`</a>

```swift
let vmafAt1080p: Bool?
```

Vero se il VMAF è stato calcolato dopo aver ingrandito i video fino al formato 1080p, come richiede il modello (PSNR e SSIM restano alla risoluzione originale). Nil nelle analisi fatte prima di questa modifica.

### <a id="vmafmodel" href="#vmafmodel">`vmafModel`</a>

```swift
let vmafModel: String?
```

Il modello VMAF usato; `nil` nelle analisi più vecchie, che non lo registravano.

### <a id="framespersecond" href="#framespersecond">`framesPerSecond`</a>

```swift
let framesPerSecond: Double?
```

Il frame rate del video codificato.

## Enumerazione <a id="codingkeys" href="#codingkeys">`CodingKeys`</a>

```swift
enum CodingKeys: String, CodingKey
```

## Casi di CodingKeys

### <a id="codingkeys/id" href="#codingkeys/id">`id`</a>

```swift
case id
```

### <a id="codingkeys/experimentid" href="#codingkeys/experimentid">`experimentID`</a>

```swift
case experimentID
```

### <a id="codingkeys/outputfilename" href="#codingkeys/outputfilename">`outputFileName`</a>

```swift
case outputFileName
```

### <a id="codingkeys/analyzedat" href="#codingkeys/analyzedat">`analyzedAt`</a>

```swift
case analyzedAt
```

### <a id="codingkeys/analysisdurationseconds" href="#codingkeys/analysisdurationseconds">`analysisDurationSeconds`</a>

```swift
case analysisDurationSeconds
```

### <a id="codingkeys/originalframecount" href="#codingkeys/originalframecount">`originalFrameCount`</a>

```swift
case originalFrameCount
```

### <a id="codingkeys/outputframecount" href="#codingkeys/outputframecount">`outputFrameCount`</a>

```swift
case outputFrameCount
```

### <a id="codingkeys/outputfilesizebytes" href="#codingkeys/outputfilesizebytes">`outputFileSizeBytes`</a>

```swift
case outputFileSizeBytes
```

### <a id="codingkeys/videobitratebitspersecond" href="#codingkeys/videobitratebitspersecond">`videoBitrateBitsPerSecond`</a>

```swift
case videoBitrateBitsPerSecond
```

### <a id="codingkeys/encodingsettings" href="#codingkeys/encodingsettings">`encodingSettings`</a>

```swift
case encodingSettings
```

### <a id="codingkeys/frametypesummary" href="#codingkeys/frametypesummary">`frameTypeSummary`</a>

```swift
case frameTypeSummary
```

### <a id="codingkeys/comparedframecount" href="#codingkeys/comparedframecount">`comparedFrameCount`</a>

```swift
case comparedFrameCount
```

### <a id="codingkeys/summary" href="#codingkeys/summary">`summary`</a>

```swift
case summary
```

### <a id="codingkeys/vmafframecount" href="#codingkeys/vmafframecount">`vmafFrameCount`</a>

```swift
case vmafFrameCount
```

### <a id="codingkeys/vmafminimum" href="#codingkeys/vmafminimum">`vmafMinimum`</a>

```swift
case vmafMinimum
```

### <a id="codingkeys/worstframeindex" href="#codingkeys/worstframeindex">`worstFrameIndex`</a>

```swift
case worstFrameIndex
```

### <a id="codingkeys/vmafat1080p" href="#codingkeys/vmafat1080p">`vmafAt1080p`</a>

```swift
case vmafAt1080p
```

### <a id="codingkeys/vmafmodel" href="#codingkeys/vmafmodel">`vmafModel`</a>

```swift
case vmafModel
```

### <a id="codingkeys/framespersecond" href="#codingkeys/framespersecond">`framesPerSecond`</a>

```swift
case framesPerSecond
```

## Vedi anche

### Analisi della qualità

- `struct` [`QualityAnalysisService`](/CodecLab/it/qualityanalysisservice/)

  L'analisi della qualità: il confronto del video codificato con l'originale, fotogramma per fotogramma.

- `struct` [`QualityAnalysisOutput`](/CodecLab/it/qualityanalysisoutput/)

  Il risultato di un'analisi appena conclusa: il riepilogo da salvare nell'elenco delle analisi e i valori di ogni fotogramma, da salvare a parte.

- `struct` [`AnalysisFrameData`](/CodecLab/it/analysisframedata/)

  I valori di ogni fotogramma di un'analisi, salvati in un file a parte (vedi [`FrameDataStore`](/CodecLab/it/framedatastore/)).

- `struct` [`VMAFPlan`](/CodecLab/it/vmafplan/)

  Il modello VMAF usato e l'eventuale cambio di risoluzione prima del calcolo.

- `struct` [`VMAFFrameStatistics`](/CodecLab/it/vmafframestatistics/)

  Le statistiche del VMAF per fotogramma salvate nel risultato: quanti valori, minimo e fotogramma peggiore.

- `struct` [`VMAFReport`](/CodecLab/it/vmafreport/)

  Il rapporto prodotto da libvmaf durante l'analisi: le medie delle metriche e il VMAF di ogni fotogramma.

- `struct` [`QualityMetricSummary`](/CodecLab/it/qualitymetricsummary/)

  Le medie delle tre metriche di qualità sull'intero video: VMAF, PSNR della luminanza e SSIM.

- `struct` [`FrameQuantizationSample`](/CodecLab/it/framequantizationsample/)

  Il QP (parametro di quantizzazione) di un fotogramma, come lo riporta l'encoder software.

- `enum` [`FrameQuantizationParser`](/CodecLab/it/framequantizationparser/)

  La lettura del QP di ogni fotogramma dai dati scritti dagli encoder software: il log di debug di x264 e il file CSV di x265.

- `enum` [`FrameSizeStatistics`](/CodecLab/it/framesizestatistics/)

  I calcoli sulle dimensioni dei fotogrammi del video codificato: il loro ordine di visualizzazione e il bitrate di ogni secondo.

- `struct` [`VideoFrameTypeSummary`](/CodecLab/it/videoframetypesummary/)

  Quanti fotogrammi I, P e B contiene un video.
