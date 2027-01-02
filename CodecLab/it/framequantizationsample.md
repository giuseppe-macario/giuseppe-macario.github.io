---
title: "FrameQuantizationSample"
kind: struct
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Models/EncodingExperiment.swift#L56-L71"
---

Il QP (parametro di quantizzazione) di un fotogramma, come lo riporta l'encoder software.

```swift
nonisolated struct FrameQuantizationSample: Codable, Equatable, Identifiable, Sendable
```

## Panoramica

Il QP dice quanto l'encoder ha «arrotondato» i dettagli di quel fotogramma: più è alto, meno bit e più perdita di qualità. Lo mostra il grafico del QP lungo il video, allineato al VMAF, per capire se un calo di qualità dipende da una quantizzazione più forte. VideoToolbox non fornisce questo dato.

## Proprietà

### <a id="encodeorder" href="#encodeorder">`encodeOrder`</a>

```swift
let encodeOrder: Int
```

La posizione del fotogramma nell'ordine di codifica (0, 1, 2, …).

### <a id="pictureordercount" href="#pictureordercount">`pictureOrderCount`</a>

```swift
let pictureOrderCount: Int
```

Il Picture Order Count, che stabilisce l'ordine di visualizzazione all'interno di un GOP.

### <a id="frametype" href="#frametype">`frameType`</a>

```swift
let frameType: String
```

Il tipo di fotogramma: "I", "P" o "B".

### <a id="qp" href="#qp">`qp`</a>

```swift
let qp: Double
```

Il QP medio del fotogramma.

### <a id="displayorder" href="#displayorder">`displayOrder`</a>

```swift
var displayOrder = 0
```

La posizione nel video (0, 1, 2, …), calcolata da [`FrameQuantizationParser`](/CodecLab/it/framequantizationparser/).

### <a id="id" href="#id">`id`</a>

```swift
var id: Int { get }
```

L'identificativo del campione: la sua posizione nell'ordine di codifica.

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

- `enum` [`FrameQuantizationParser`](/CodecLab/it/framequantizationparser/)

  La lettura del QP di ogni fotogramma dai dati scritti dagli encoder software: il log di debug di x264 e il file CSV di x265.

- `enum` [`FrameSizeStatistics`](/CodecLab/it/framesizestatistics/)

  I calcoli sulle dimensioni dei fotogrammi del video codificato: il loro ordine di visualizzazione e il bitrate di ogni secondo.

- `struct` [`VideoFrameTypeSummary`](/CodecLab/it/videoframetypesummary/)

  Quanti fotogrammi I, P e B contiene un video.
