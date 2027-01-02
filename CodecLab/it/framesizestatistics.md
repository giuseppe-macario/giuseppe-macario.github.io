---
title: "FrameSizeStatistics"
kind: enum
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Models/QualityAnalysis.swift#L360-L397"
---

I calcoli sulle dimensioni dei fotogrammi del video codificato: il loro ordine di visualizzazione e il bitrate di ogni secondo.

```swift
enum FrameSizeStatistics
```

## Panoramica

Servono al grafico «Dimensione dei fotogrammi / Bitrate al secondo», che mostra dove l'encoder ha speso più bit.

## Metodi di tipo

### <a id="bitratepersecondkbps(framesizes:framespersecond:)" href="#bitratepersecondkbps(framesizes:framespersecond:)">`bitratePerSecondKbps(frameSizes:framesPerSecond:)`</a>

```swift
static func bitratePerSecondKbps(
    frameSizes: [Int],
    framesPerSecond: Double
) -> [Double]
```

Il bitrate di ogni secondo di video.

I fotogrammi vengono raggruppati per secondo in base al frame rate; l'ultimo gruppo può essere più corto di un secondo, e il suo bitrate tiene conto della durata effettiva.

#### Parametri

- `frameSizes`

  La dimensione di ogni fotogramma, in byte, nell'ordine di visualizzazione.

- `framesPerSecond`

  Il frame rate.

#### Restituisce

Il bitrate di ogni secondo, in kb/s; vuoto se il frame rate non è valido.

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

- `struct` [`VideoFrameTypeSummary`](/CodecLab/it/videoframetypesummary/)

  Quanti fotogrammi I, P e B contiene un video.
