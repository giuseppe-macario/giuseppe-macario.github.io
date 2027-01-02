---
title: "VMAFPlan"
kind: struct
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Models/QualityAnalysis.swift#L98-L153"
---

Il modello VMAF usato e l'eventuale cambio di risoluzione prima del calcolo.

```swift
struct VMAFPlan: Equatable
```

## Panoramica

CodecLab usa i modelli VMAF v1 di Netflix (giugno 2026). Il modello predefinito è tarato per un video 1080p visto da tre volte l'altezza dello schermo (3H): i video che stanno dentro un riquadro 1920×1080 (1080×1920 se verticali) vengono ingranditi fino a riempirlo, senza deformarli. I video 4K usano il modello per il 4K visto da vicino (1,5H), alla loro risoluzione.

Il VMAF si calcola sempre a 10 bit, come raccomanda Netflix per i modelli v1.

## Proprietà

### <a id="model" href="#model">`model`</a>

```swift
let model: String
```

Il modello da usare.

### <a id="scaledwidth" href="#scaledwidth">`scaledWidth`</a>

```swift
let scaledWidth: Int?
```

La larghezza a cui portare i due video prima del VMAF; `nil` per lasciarli come sono.

### <a id="scaledheight" href="#scaledheight">`scaledHeight`</a>

```swift
let scaledHeight: Int?
```

L'altezza a cui portare i due video prima del VMAF; `nil` per lasciarli come sono.

### <a id="scalefilter" href="#scalefilter">`scaleFilter`</a>

```swift
var scaleFilter: String? { get }
```

Il filtro `scale` di FFmpeg, bicubico come raccomandato per il VMAF; `nil` senza cambio di risoluzione.

### <a id="isupscaled" href="#isupscaled">`isUpscaled`</a>

```swift
var isUpscaled: Bool { get }
```

Vero se i video vengono ingranditi prima del VMAF.

## Proprietà di tipo

### <a id="defaultmodel" href="#defaultmodel">`defaultModel`</a>

```swift
static let defaultModel = "vmaf_v1.0.16_3d0h"
```

Il modello predefinito di libvmaf: VMAF v1, 1080p visto a 3H, punteggi da 0 a 100.

### <a id="model4k" href="#model4k">`model4K`</a>

```swift
static let model4K = "vmaf_v1.0.16_1d5h_2160"
```

Il modello di libvmaf per i video 4K: VMAF v1, 2160p visto a 1,5H, punteggi da 0 a 100.

### <a id="pixelformat" href="#pixelformat">`pixelFormat`</a>

```swift
static let pixelFormat = "yuv420p10le"
```

Il formato dei pixel in cui si calcola il VMAF: 10 bit, come raccomandato per i modelli v1.

## Metodi di tipo

### <a id="forvideo(width:height:)" href="#forvideo(width:height:)">`forVideo(width:height:)`</a>

```swift
static func forVideo(
    width: Int?,
    height: Int?
) -> VMAFPlan
```

Sceglie modello e risoluzione per un video.

#### Parametri

- `width`

  La larghezza del video codificato.

- `height`

  L'altezza del video codificato.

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
