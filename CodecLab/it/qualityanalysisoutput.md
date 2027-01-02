---
title: "QualityAnalysisOutput"
kind: struct
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Services/QualityAnalysisService.swift#L9-L14"
---

Il risultato di un'analisi appena conclusa: il riepilogo da salvare nell'elenco delle analisi e i valori di ogni fotogramma, da salvare a parte.

```swift
struct QualityAnalysisOutput
```

## Proprietà

### <a id="result" href="#result">`result`</a>

```swift
let result: VideoQualityAnalysisResult
```

Il riepilogo dell'analisi.

### <a id="frames" href="#frames">`frames`</a>

```swift
let frames: AnalysisFrameData
```

I valori di ogni fotogramma.

## Vedi anche

### Analisi della qualità

- `struct` [`QualityAnalysisService`](/CodecLab/it/qualityanalysisservice/)

  L'analisi della qualità: il confronto del video codificato con l'originale, fotogramma per fotogramma.

- `struct` [`VideoQualityAnalysisResult`](/CodecLab/it/videoqualityanalysisresult/)

  Il risultato di un'analisi della qualità: quanto il video codificato è fedele all'originale.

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
