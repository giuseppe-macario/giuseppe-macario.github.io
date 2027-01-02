---
title: "QualityAnalysisService"
kind: struct
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Services/QualityAnalysisService.swift#L22-L318"
---

L'analisi della qualità: il confronto del video codificato con l'originale, fotogramma per fotogramma.

```swift
struct QualityAnalysisService
```

## Panoramica

Conta i fotogrammi dei due video, legge i tipi e le dimensioni dei fotogrammi codificati e calcola con libvmaf le tre metriche: VMAF, PSNR della luminanza e SSIM. Il modello VMAF e l'eventuale ingrandimento dipendono dalla risoluzione (vedi [`VMAFPlan`](/CodecLab/it/vmafplan/)). Estrae anche i singoli fotogrammi per il confronto visivo.

## Metodi

### <a id="analyze(experiment:sourceurl:outputurl:processcontrol:elapsedduration:onstage:onvmafstarted:onprogress:)" href="#analyze(experiment:sourceurl:outputurl:processcontrol:elapsedduration:onstage:onvmafstarted:onprogress:)">`analyze(experiment:sourceURL:outputURL:processControl:elapsedDuration:onStage:onVMAFStarted:onProgress:)`</a>

```swift
func analyze(
    experiment: EncodingExperiment,
    sourceURL: URL,
    outputURL: URL,
    processControl: FFmpegProcessControl,
    elapsedDuration: () -> TimeInterval,
    onStage: (String) -> Void,
    onVMAFStarted: (_ isProgressDeterminate: Bool) -> Void,
    onProgress: @escaping @Sendable (Double) -> Void
) async throws -> QualityAnalysisOutput
```

Analizza la qualità di un esperimento codificato.

I video che stanno dentro il formato 1080p vengono ingranditi fino a riempirlo prima del VMAF, come richiede il modello VMAF v1 a 3H; i video 4K usano il modello v1 per il 4K. Il VMAF si calcola a 10 bit; PSNR e SSIM restano sempre alla risoluzione originale.

#### Parametri

- `experiment`

  L'esperimento da analizzare.

- `sourceURL`

  Il file originale.

- `outputURL`

  Il file codificato.

- `processControl`

  Il controllo per pausa e annullamento, valido per tutti i processi dell'analisi.

- `elapsedDuration`

  Restituisce il tempo di lavoro trascorso, escluse le pause.

- `onStage`

  Chiamata all'inizio di ogni fase, con la descrizione da mostrare.

- `onVMAFStarted`

  Chiamata all'inizio del calcolo VMAF, il passaggio più lungo; indica se l'avanzamento sarà misurabile.

- `onProgress`

  Chiamata con l'avanzamento del calcolo VMAF (0–1), da un thread secondario.

#### Restituisce

Il riepilogo e i valori di ogni fotogramma.

#### Errori

[`AppError`](/CodecLab/it/apperror/) se un file non ha video o se FFmpeg fallisce; `CancellationError` se l'analisi viene annullata.

## Metodi di tipo

### <a id="extractframe(from:index:clip:)" href="#extractframe(from:index:clip:)">`extractFrame(from:index:clip:)`</a>

```swift
static func extractFrame(
    from url: URL,
    index: Int,
    clip: ClipRange?
) async throws -> Data
```

Estrae un fotogramma come immagine PNG.

#### Parametri

- `url`

  Il file video.

- `index`

  Il numero del fotogramma, contato dall'inizio del video o dello spezzone, come in libvmaf.

- `clip`

  Lo spezzone da cui contare; `nil` per il file intero.

#### Restituisce

I dati dell'immagine PNG.

#### Errori

[`AppError`](/CodecLab/it/apperror/) se FFmpeg non restituisce il fotogramma.

## Vedi anche

### Analisi della qualità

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

- `struct` [`VideoFrameTypeSummary`](/CodecLab/it/videoframetypesummary/)

  Quanti fotogrammi I, P e B contiene un video.
