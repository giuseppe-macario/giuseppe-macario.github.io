---
title: "ProcessExecutionResult"
kind: struct
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Services/MediaTools.swift#L231-L261"
---

Ciò che un processo terminato ha scritto (output e messaggi di errore) e il suo codice di uscita.

```swift
struct ProcessExecutionResult: Sendable
```

## Proprietà

### <a id="exitcode" href="#exitcode">`exitCode`</a>

```swift
let exitCode: Int32
```

Il codice di uscita: 0 se il processo è terminato senza errori.

### <a id="standardoutput" href="#standardoutput">`standardOutput`</a>

```swift
let standardOutput: Data
```

Quanto scritto su stdout.

### <a id="standarderror" href="#standarderror">`standardError`</a>

```swift
let standardError: Data
```

Quanto scritto su stderr.

### <a id="outputtext" href="#outputtext">`outputText`</a>

```swift
var outputText: String { get }
```

stdout come testo.

### <a id="errortext" href="#errortext">`errorText`</a>

```swift
var errorText: String { get }
```

stderr come testo.

### <a id="errorsummary" href="#errorsummary">`errorSummary`</a>

```swift
var errorSummary: String { get }
```

Le ultime righe utili di stderr, senza i messaggi di debug (che possono essere migliaia).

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
