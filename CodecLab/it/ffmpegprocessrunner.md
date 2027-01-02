---
title: "FFmpegProcessRunner"
kind: enum
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Services/MediaTools.swift#L267-L415"
---

L'esecuzione di FFmpeg e FFprobe come processi separati, con avanzamento, pausa e annullamento.

```swift
enum FFmpegProcessRunner
```

## Panoramica

Tutti i lavori di CodecLab passano da qui. L'avanzamento viene letto dalle righe che FFmpeg scrive con l'opzione `-progress`; la pausa sospende il processo, e l'annullamento lo termina.

## Metodi di tipo

### <a id="run(executableurl:arguments:durationseconds:processcontrol:onprogress:)" href="#run(executableurl:arguments:durationseconds:processcontrol:onprogress:)">`run(executableURL:arguments:durationSeconds:processControl:onProgress:)`</a>

```swift
static func run(
    executableURL: URL,
    arguments: [String],
    durationSeconds: Double? = nil,
    processControl: FFmpegProcessControl? = nil,
    onProgress: (@Sendable (Double) -> Void)? = nil
) async throws -> ProcessExecutionResult
```

Esegue un programma e ne raccoglie l'output, fuori dal thread principale.

stderr viene scritto su un file temporaneo, perché una pipe piena bloccherebbe FFmpeg. Se il task viene annullato, il processo viene terminato.

#### Parametri

- `executableURL`

  Il programma da eseguire.

- `arguments`

  Gli argomenti.

- `durationSeconds`

  La durata del video in lavorazione, per calcolare l'avanzamento.

- `processControl`

  Il controllo che permette di sospendere, riprendere e terminare il processo.

- `onProgress`

  Chiamata con l'avanzamento (0–1), da un thread secondario. Richiede l'opzione `-progress pipe:1` e una durata.

#### Restituisce

L'output del processo.

#### Errori

[`AppError`](/CodecLab/it/apperror/) con le ultime righe utili di stderr se il processo termina con un codice diverso da zero; `CancellationError` se il task è stato annullato.

## Vedi anche

### Codifica e strumenti esterni

- `struct` [`EncodingService`](/CodecLab/it/encodingservice/)

  La codifica di un video con FFmpeg, secondo le impostazioni di un esperimento.

- `struct` [`AudioEncodingService`](/CodecLab/it/audioencodingservice/)

  La codifica della traccia audio di un file in AAC, in un file .m4a: è il lavoro degli Esperimenti audio.

- `struct` [`EncodingServiceOutput`](/CodecLab/it/encodingserviceoutput/)

  Il risultato di una codifica video riuscita: le misure del file prodotto e, per le codifiche software, il QP di ogni fotogramma.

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
