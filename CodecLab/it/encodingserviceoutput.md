---
title: "EncodingServiceOutput"
kind: struct
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Services/EncodingService.swift#L9-L18"
---

Il risultato di una codifica video riuscita: le misure del file prodotto e, per le codifiche software, il QP di ogni fotogramma.

```swift
struct EncodingServiceOutput
```

## Proprietà

### <a id="outputfilename" href="#outputfilename">`outputFileName`</a>

```swift
let outputFileName: String
```

Il nome del file prodotto.

### <a id="outputbookmarkdata" href="#outputbookmarkdata">`outputBookmarkData`</a>

```swift
let outputBookmarkData: Data
```

Il bookmark del file prodotto.

### <a id="outputinfo" href="#outputinfo">`outputInfo`</a>

```swift
let outputInfo: EncodingOutputInfo
```

Le misure del file prodotto.

### <a id="framequantization" href="#framequantization">`frameQuantization`</a>

```swift
var frameQuantization: [FrameQuantizationSample] = []
```

Il QP di ogni fotogramma, solo per le codifiche software; vuoto per VideoToolbox.

## Vedi anche

### Codifica e strumenti esterni

- `struct` [`EncodingService`](/CodecLab/it/encodingservice/)

  La codifica di un video con FFmpeg, secondo le impostazioni di un esperimento.

- `struct` [`AudioEncodingService`](/CodecLab/it/audioencodingservice/)

  La codifica della traccia audio di un file in AAC, in un file .m4a: è il lavoro degli Esperimenti audio.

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
