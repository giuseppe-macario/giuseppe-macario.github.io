---
title: "VMAFReport"
kind: struct
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Models/QualityAnalysis.swift#L36-L86"
---

Il rapporto prodotto da libvmaf durante l'analisi: le medie delle metriche e il VMAF di ogni fotogramma.

```swift
struct VMAFReport: Decodable
```

## Panoramica

Il VMAF fotogramma per fotogramma serve a trovare i momenti peggiori, che la media nasconde, e a disegnare il grafico del VMAF lungo il video.

## Inizializzatori

### <a id="init(comparedframecount:vmafperframe:pooledmetrics:)" href="#init(comparedframecount:vmafperframe:pooledmetrics:)">`init(comparedFrameCount:vmafPerFrame:pooledMetrics:)`</a>

```swift
init(
    comparedFrameCount: Int,
    vmafPerFrame: [Double],
    pooledMetrics: QualityMetricSummary
)
```

Crea un rapporto a partire dai suoi valori.

Serve per combinare due rapporti: quando il video viene ingrandito a 1080p, il VMAF viene da un calcolo e PSNR e SSIM da un altro.

#### Parametri

- `comparedFrameCount`

  Il numero di fotogrammi confrontati.

- `vmafPerFrame`

  Il VMAF di ogni fotogramma.

- `pooledMetrics`

  Le medie delle metriche.

### <a id="init(from:)" href="#init(from:)">`init(from:)`</a>

```swift
init(from decoder: Decoder) throws
```

Legge il rapporto, ordina i fotogrammi e arrotonda il VMAF a due decimali, che bastano e riducono molto lo spazio occupato nei file salvati.

## Proprietà

### <a id="comparedframecount" href="#comparedframecount">`comparedFrameCount`</a>

```swift
let comparedFrameCount: Int
```

Il numero di fotogrammi confrontati.

### <a id="vmafperframe" href="#vmafperframe">`vmafPerFrame`</a>

```swift
let vmafPerFrame: [Double]
```

Il VMAF di ogni fotogramma, in ordine, arrotondato a due decimali.

### <a id="pooledmetrics" href="#pooledmetrics">`pooledMetrics`</a>

```swift
let pooledMetrics: QualityMetricSummary
```

Le medie delle metriche.

## Enumerazione <a id="codingkeys" href="#codingkeys">`CodingKeys`</a>

```swift
enum CodingKeys: String, CodingKey
```

## Casi di CodingKeys

### <a id="codingkeys/frames" href="#codingkeys/frames">`frames`</a>

```swift
case frames
```

### <a id="codingkeys/pooledmetrics" href="#codingkeys/pooledmetrics">`pooledMetrics`</a>

```swift
case pooledMetrics = "pooled_metrics"
```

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
