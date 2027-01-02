---
title: "AudioEncodingService"
kind: struct
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Services/EncodingService.swift#L383-L461"
---

La codifica della traccia audio di un file in AAC, in un file .m4a: è il lavoro degli Esperimenti audio.

```swift
struct AudioEncodingService
```

## Panoramica

Codifica la prima traccia audio, del file intero o di uno spezzone, con l'encoder e il bitrate scelti, e misura il file prodotto.

## Metodi

### <a id="encode(_:sourceurl:outputurl:processcontrol:elapsedduration:onprogress:)" href="#encode(_:sourceurl:outputurl:processcontrol:elapsedduration:onprogress:)">`encode(_:sourceURL:outputURL:processControl:elapsedDuration:onProgress:)`</a>

```swift
func encode(
    _ experiment: AudioExperiment,
    sourceURL: URL,
    outputURL: URL,
    processControl: FFmpegProcessControl,
    elapsedDuration: () -> TimeInterval,
    onProgress: @escaping @Sendable (Double) -> Void
) async throws -> (bookmark: Data, info: AudioOutputInfo)
```

Codifica la traccia audio e misura il file prodotto.

#### Parametri

- `experiment`

  L'esperimento audio: encoder, bitrate e spezzone.

- `sourceURL`

  Il file originale.

- `outputURL`

  La destinazione (.m4a).

- `processControl`

  Il controllo per pausa e annullamento.

- `elapsedDuration`

  Restituisce il tempo di lavoro trascorso, escluse le pause.

- `onProgress`

  Chiamata con l'avanzamento (0–1), da un thread secondario.

#### Restituisce

Il bookmark e le misure del file prodotto.

#### Errori

[`AppError`](/CodecLab/it/apperror/) se l'originale non ha audio o se FFmpeg fallisce; `CancellationError` se la codifica viene annullata.

## Vedi anche

### Codifica e strumenti esterni

- `struct` [`EncodingService`](/CodecLab/it/encodingservice/)

  La codifica di un video con FFmpeg, secondo le impostazioni di un esperimento.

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

- `protocol` [`MediaServices`](/CodecLab/it/mediaservices/)

  Le operazioni che eseguono FFmpeg o FFprobe, usate da [`AppViewModel`](/CodecLab/it/appviewmodel/) e [`JobFactory`](/CodecLab/it/jobfactory/).

- `struct` [`FFmpegServices`](/CodecLab/it/ffmpegservices/)

  I servizi veri, che eseguono FFmpeg e FFprobe.
