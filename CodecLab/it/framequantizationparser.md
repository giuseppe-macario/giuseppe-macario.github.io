---
title: "FrameQuantizationParser"
kind: enum
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Services/EncodingService.swift#L470-L591"
---

La lettura del QP di ogni fotogramma dai dati scritti dagli encoder software: il log di debug di x264 e il file CSV di x265.

```swift
enum FrameQuantizationParser
```

## Panoramica

Gli encoder elencano i fotogrammi nell'ordine in cui li codificano, che con i B-frame non è quello in cui si vedono: il lettore li riporta nell'ordine di visualizzazione, per allinearli al VMAF.

## Metodi di tipo

### <a id="indisplayorder(_:)" href="#indisplayorder(_:)">`inDisplayOrder(_:)`</a>

```swift
static func inDisplayOrder(_ samples: [FrameQuantizationSample]) -> [FrameQuantizationSample]
```

Mette i fotogrammi nell'ordine in cui vengono mostrati e ne numera la posizione.

Il POC riparte da zero a ogni IDR (con x264, a ogni GOP chiuso): i fotogrammi vengono quindi divisi in gruppi seguendo l'ordine di codifica e ordinati per POC dentro ogni gruppo.

#### Parametri

- `samples`

  I campioni, in qualsiasi ordine.

#### Restituisce

I campioni in ordine di visualizzazione, con [`displayOrder`](/CodecLab/it/framequantizationsample/#displayorder) impostato.

### <a id="parseh264debuglog(_:)" href="#parseh264debuglog(_:)">`parseH264DebugLog(_:)`</a>

```swift
static func parseH264DebugLog(_ log: String) -> [FrameQuantizationSample]
```

Legge il QP dal log di debug di libx264.

Le righe utili sono del tipo `frame= 3 QP=24.00 NAL=2 Slice:B Poc:4 …`; le altre vengono ignorate.

#### Parametri

- `log`

  Il contenuto di stderr della codifica.

#### Restituisce

I campioni, in ordine di visualizzazione.

### <a id="parsehevccsv(at:)" href="#parsehevccsv(at:)">`parseHEVCCSV(at:)`</a>

```swift
static func parseHEVCCSV(at url: URL) -> [FrameQuantizationSample]
```

Legge il QP dal file CSV di libx265, con le colonne "Encode Order", "Type", "POC" e "QP".

#### Parametri

- `url`

  Il file CSV.

#### Restituisce

I campioni, in ordine di visualizzazione; un elenco vuoto se il file non è leggibile o non ha le colonne attese.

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

- `enum` [`FrameSizeStatistics`](/CodecLab/it/framesizestatistics/)

  I calcoli sulle dimensioni dei fotogrammi del video codificato: il loro ordine di visualizzazione e il bitrate di ogni secondo.

- `struct` [`VideoFrameTypeSummary`](/CodecLab/it/videoframetypesummary/)

  Quanti fotogrammi I, P e B contiene un video.
