---
title: "VideoFrameTypeSummary"
kind: struct
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Models/FFprobeModels.swift#L293-L328"
---

Quanti fotogrammi I, P e B contiene un video.

```swift
struct VideoFrameTypeSummary: Codable, Equatable, Sendable
```

## Panoramica

I fotogrammi I sono immagini complete, i P e i B sono costruiti a partire da altri fotogrammi e costano molto meno. La proporzione dice come l'encoder ha strutturato il video: per esempio VideoToolbox, di solito, non usa fotogrammi B.

## Inizializzatori

### <a id="init(frametypes:)" href="#init(frametypes:)">`init(frameTypes:)`</a>

```swift
init(frameTypes: [String])
```

Conta i fotogrammi di ciascun tipo.

#### Parametri

- `frameTypes`

  Il tipo di ogni fotogramma: "I", "P", "B" o altro.

## Proprietà

### <a id="iframes" href="#iframes">`iFrames`</a>

```swift
let iFrames: Int
```

I fotogrammi I, codificati senza riferimenti ad altri.

### <a id="pframes" href="#pframes">`pFrames`</a>

```swift
let pFrames: Int
```

I fotogrammi P, predetti da fotogrammi precedenti.

### <a id="bframes" href="#bframes">`bFrames`</a>

```swift
let bFrames: Int
```

I fotogrammi B, predetti da fotogrammi precedenti e successivi.

### <a id="otherframes" href="#otherframes">`otherFrames`</a>

```swift
let otherFrames: Int
```

I fotogrammi di tipo diverso o sconosciuto.

### <a id="totalframes" href="#totalframes">`totalFrames`</a>

```swift
var totalFrames: Int { get }
```

Il numero totale di fotogrammi.

### <a id="ipercentage" href="#ipercentage">`iPercentage`</a>

```swift
var iPercentage: Double { get }
```

La percentuale di fotogrammi I (0–100).

### <a id="ppercentage" href="#ppercentage">`pPercentage`</a>

```swift
var pPercentage: Double { get }
```

La percentuale di fotogrammi P (0–100).

### <a id="bpercentage" href="#bpercentage">`bPercentage`</a>

```swift
var bPercentage: Double { get }
```

La percentuale di fotogrammi B (0–100).

## Vedi anche

### Analisi della qualità

- `struct` [`QualityAnalysisService`](/CodecLab/it/qualityanalysisservice/)

  L'analisi della qualità: il confronto del video codificato con l'originale, fotogramma per fotogramma.

- `struct` [`VideoQualityAnalysisResult`](/CodecLab/it/videoqualityanalysisresult/)

  Il risultato di un'analisi della qualità: quanto il video codificato è fedele all'originale.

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
