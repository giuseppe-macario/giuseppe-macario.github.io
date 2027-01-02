---
title: "QualityMetricSummary"
kind: struct
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Models/QualityAnalysis.swift#L11-L30"
---

Le medie delle tre metriche di qualità sull'intero video: VMAF, PSNR della luminanza e SSIM.

```swift
struct QualityMetricSummary: Codable
```

## Panoramica

Sono i numeri principali di ogni analisi, quelli delle schede e delle curve.

## Proprietà

### <a id="vmaf" href="#vmaf">`vmaf`</a>

```swift
let vmaf: Statistics?
```

VMAF (0–100).

### <a id="psnry" href="#psnry">`psnrY`</a>

```swift
let psnrY: Statistics?
```

PSNR della luminanza, in dB.

### <a id="ssim" href="#ssim">`ssim`</a>

```swift
let ssim: Statistics?
```

SSIM (0–1), calcolato da libvmaf con la funzione "float_ssim".

## Struttura <a id="statistics" href="#statistics">`Statistics`</a>

```swift
struct Statistics: Codable
```

Le statistiche di una metrica: CodecLab usa solo la media.

## Proprietà di Statistics

### <a id="statistics/mean" href="#statistics/mean">`mean`</a>

```swift
let mean: Double?
```

La media su tutti i fotogrammi.

## Enumerazione <a id="codingkeys" href="#codingkeys">`CodingKeys`</a>

```swift
enum CodingKeys: String, CodingKey
```

## Casi di CodingKeys

### <a id="codingkeys/vmaf" href="#codingkeys/vmaf">`vmaf`</a>

```swift
case vmaf
```

### <a id="codingkeys/psnry" href="#codingkeys/psnry">`psnrY`</a>

```swift
case psnrY = "psnr_y"
```

### <a id="codingkeys/ssim" href="#codingkeys/ssim">`ssim`</a>

```swift
case ssim = "float_ssim"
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

- `struct` [`VMAFReport`](/CodecLab/it/vmafreport/)

  Il rapporto prodotto da libvmaf durante l'analisi: le medie delle metriche e il VMAF di ogni fotogramma.

- `struct` [`FrameQuantizationSample`](/CodecLab/it/framequantizationsample/)

  Il QP (parametro di quantizzazione) di un fotogramma, come lo riporta l'encoder software.

- `enum` [`FrameQuantizationParser`](/CodecLab/it/framequantizationparser/)

  La lettura del QP di ogni fotogramma dai dati scritti dagli encoder software: il log di debug di x264 e il file CSV di x265.

- `enum` [`FrameSizeStatistics`](/CodecLab/it/framesizestatistics/)

  I calcoli sulle dimensioni dei fotogrammi del video codificato: il loro ordine di visualizzazione e il bitrate di ogni secondo.

- `struct` [`VideoFrameTypeSummary`](/CodecLab/it/videoframetypesummary/)

  Quanti fotogrammi I, P e B contiene un video.
