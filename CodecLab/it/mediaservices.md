---
title: "MediaServices"
kind: protocol
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Services/MediaServices.swift#L11-L60"
---

Le operazioni che eseguono FFmpeg o FFprobe, usate da [`AppViewModel`](/CodecLab/it/appviewmodel/) e [`JobFactory`](/CodecLab/it/jobfactory/).

```swift
@MainActor
protocol MediaServices
```

## Panoramica

Esiste per un solo motivo: provare i flussi dell'app senza avviare FFmpeg. L'implementazione vera ([`FFmpegServices`](/CodecLab/it/ffmpegservices/)) si limita a chiamare i servizi che fanno il lavoro.

## Metodi

### <a id="checktools()" href="#checktools()">`checkTools()`</a>

```swift
func checkTools() async throws -> MediaToolStatus
```

Verifica FFmpeg, FFprobe e i loro componenti ([`MediaToolService`](/CodecLab/it/mediatoolservice/)).

### <a id="probe(_:)" href="#probe(_:)">`probe(_:)`</a>

```swift
func probe(_ url: URL) async throws -> FFprobeDocument
```

Formato e tracce di un file ([`FFprobeService`](/CodecLab/it/ffprobeservice/)).

### <a id="analyzebitrate(_:streams:)" href="#analyzebitrate(_:streams:)">`analyzeBitrate(_:streams:)`</a>

```swift
func analyzeBitrate(
    _ url: URL,
    streams: [FFprobeStream]
) async throws -> [Int: StreamBitrateAnalysis]
```

Il bitrate (costante o variabile) di ogni traccia, sui primi 60 secondi.

### <a id="frametypes(_:processcontrol:)" href="#frametypes(_:processcontrol:)">`frameTypes(_:processControl:)`</a>

```swift
func frameTypes(
    _ url: URL,
    processControl: FFmpegProcessControl
) async throws -> [String]
```

Il tipo di ogni fotogramma della prima traccia video.

### <a id="referencebitratekbps(_:start:duration:processcontrol:)" href="#referencebitratekbps(_:start:duration:processcontrol:)">`referenceBitrateKbps(_:start:duration:processControl:)`</a>

```swift
func referenceBitrateKbps(
    _ url: URL,
    start: Double,
    duration: Double,
    processControl: FFmpegProcessControl
) async throws -> Double
```

Il bitrate della codifica di prova, in kb/s ([`ComplexityProbe`](/CodecLab/it/complexityprobe/)).

### <a id="encodevideo(settings:sourceurl:outputurl:processcontrol:elapsedduration:onprogress:)" href="#encodevideo(settings:sourceurl:outputurl:processcontrol:elapsedduration:onprogress:)">`encodeVideo(settings:sourceURL:outputURL:processControl:elapsedDuration:onProgress:)`</a>

```swift
func encodeVideo(
    settings: EncodingSettings,
    sourceURL: URL,
    outputURL: URL,
    processControl: FFmpegProcessControl,
    elapsedDuration: () -> TimeInterval,
    onProgress: @escaping @Sendable (Double) -> Void
) async throws -> EncodingServiceOutput
```

La codifica video di un esperimento ([`EncodingService`](/CodecLab/it/encodingservice/)).

### <a id="encodeaudio(_:sourceurl:outputurl:processcontrol:elapsedduration:onprogress:)" href="#encodeaudio(_:sourceurl:outputurl:processcontrol:elapsedduration:onprogress:)">`encodeAudio(_:sourceURL:outputURL:processControl:elapsedDuration:onProgress:)`</a>

```swift
func encodeAudio(
    _ experiment: AudioExperiment,
    sourceURL: URL,
    outputURL: URL,
    processControl: FFmpegProcessControl,
    elapsedDuration: () -> TimeInterval,
    onProgress: @escaping @Sendable (Double) -> Void
) async throws -> (bookmark: Data, info: AudioOutputInfo)
```

La codifica audio di un esperimento audio ([`AudioEncodingService`](/CodecLab/it/audioencodingservice/)).

### <a id="analyzequality(experiment:sourceurl:outputurl:processcontrol:elapsedduration:onstage:onvmafstarted:onprogress:)" href="#analyzequality(experiment:sourceurl:outputurl:processcontrol:elapsedduration:onstage:onvmafstarted:onprogress:)">`analyzeQuality(experiment:sourceURL:outputURL:processControl:elapsedDuration:onStage:onVMAFStarted:onProgress:)`</a>

```swift
func analyzeQuality(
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

L'analisi della qualità di un esperimento codificato ([`QualityAnalysisService`](/CodecLab/it/qualityanalysisservice/)).

### <a id="extractframe(from:index:clip:)" href="#extractframe(from:index:clip:)">`extractFrame(from:index:clip:)`</a>

```swift
func extractFrame(
    from url: URL,
    index: Int,
    clip: ClipRange?
) async throws -> Data
```

Un fotogramma come immagine PNG.

## Vedi anche

### Codifica e strumenti esterni

- `struct` [`EncodingService`](/CodecLab/it/encodingservice/)

  La codifica di un video con FFmpeg, secondo le impostazioni di un esperimento.

- `struct` [`AudioEncodingService`](/CodecLab/it/audioencodingservice/)

  La codifica della traccia audio di un file in AAC, in un file .m4a: è il lavoro degli Esperimenti audio.

- `struct` [`EncodingServiceOutput`](/CodecLab/it/encodingserviceoutput/)

  Il risultato di una codifica video riuscita: le misure del file prodotto e, per le codifiche software, il QP di ogni fotogramma.

- `enum` [`FFmpegProcessRunner`](/CodecLab/it/ffmpegprocessrunner/)

  L'esecuzione di FFmpeg e FFprobe come processi separati, con avanzamento, pausa e annullamento.

- `class` [`FFmpegProcessControl`](/CodecLab/it/ffmpegprocesscontrol/)

  Il telecomando del processo FFmpeg in esecuzione: permette di sospenderlo, riprenderlo e terminarlo.

- `struct` [`ProcessExecutionResult`](/CodecLab/it/processexecutionresult/)

  Ciò che un processo terminato ha scritto (output e messaggi di errore) e il suo codice di uscita.

- `struct` [`FFprobeService`](/CodecLab/it/ffprobeservice/)

  La lettura delle informazioni di un file con FFprobe: tracce, contenitore, pacchetti e tipi di fotogramma.

- `struct` [`MediaToolService`](/CodecLab/it/mediatoolservice/)

  La verifica, all'avvio, che sul Mac ci sia tutto ciò che serve a CodecLab.

- `struct` [`MediaToolStatus`](/CodecLab/it/mediatoolstatus/)

  Il risultato della verifica degli strumenti, mostrato nella sezione Sistema: le versioni di FFmpeg e FFprobe, la disponibilità degli encoder hardware, di libvmaf e dell'AAC di Apple, con le informazioni su ciascuno.

- `enum` [`MediaToolPaths`](/CodecLab/it/mediatoolpaths/)

  Dove CodecLab cerca FFmpeg e FFprobe: nella cartella in cui li installa Homebrew sui Mac con chip Apple, `/opt/homebrew/bin`.

- `struct` [`AppError`](/CodecLab/it/apperror/)

  Un errore con un messaggio già pronto da mostrare all'utente, in italiano e senza dettagli tecnici superflui.

- `struct` [`FFmpegServices`](/CodecLab/it/ffmpegservices/)

  I servizi veri, che eseguono FFmpeg e FFprobe.
