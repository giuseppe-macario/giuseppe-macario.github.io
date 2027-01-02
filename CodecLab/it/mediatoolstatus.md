---
title: "MediaToolStatus"
description: "Il risultato della verifica degli strumenti: le versioni di FFmpeg e FFprobe e la disponibilità di encoder hardware, libvmaf e AAC di Apple."
kind: struct
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Services/MediaTools.swift#L34-L54"
---

Il risultato della verifica degli strumenti, mostrato nella sezione Sistema: le versioni di FFmpeg e FFprobe, la disponibilità degli encoder hardware, di libvmaf e dell'AAC di Apple, con le informazioni su ciascuno.

```swift
struct MediaToolStatus: Sendable
```

## Proprietà

### <a id="ffmpegversion" href="#ffmpegversion">`ffmpegVersion`</a>

```swift
let ffmpegVersion: String
```

La prima riga di `ffmpeg -version`.

### <a id="ffprobeversion" href="#ffprobeversion">`ffprobeVersion`</a>

```swift
let ffprobeVersion: String
```

La prima riga di `ffprobe -version`.

### <a id="ish264hardwareencoderavailable" href="#ish264hardwareencoderavailable">`isH264HardwareEncoderAvailable`</a>

```swift
let isH264HardwareEncoderAvailable: Bool
```

Vero se VideoToolbox codifica in H.264 su questo Mac.

### <a id="ishevchardwareencoderavailable" href="#ishevchardwareencoderavailable">`isHEVCHardwareEncoderAvailable`</a>

```swift
let isHEVCHardwareEncoderAvailable: Bool
```

Vero se VideoToolbox codifica in HEVC su questo Mac.

### <a id="islibvmafavailable" href="#islibvmafavailable">`isLibVMAFAvailable`</a>

```swift
let isLibVMAFAvailable: Bool
```

Vero se FFmpeg include libvmaf, necessaria per l'analisi qualità.

### <a id="isappleaacavailable" href="#isappleaacavailable">`isAppleAACAvailable`</a>

```swift
let isAppleAACAvailable: Bool
```

Vero se FFmpeg include l'encoder AAC di AudioToolbox (`aac_at`).

### <a id="h264encoderdetail" href="#h264encoderdetail">`h264EncoderDetail`</a>

```swift
var h264EncoderDetail: String? = nil
```

Le informazioni mostrate sotto ogni voce in Sistema, come la versione per FFmpeg: nome e descrizione dell'encoder secondo FFmpeg, versione di libvmaf e modello usato.

### <a id="hevcencoderdetail" href="#hevcencoderdetail">`hevcEncoderDetail`</a>

```swift
var hevcEncoderDetail: String? = nil
```

### <a id="libvmafdetail" href="#libvmafdetail">`libVMAFDetail`</a>

```swift
var libVMAFDetail: String? = nil
```

### <a id="appleaacdetail" href="#appleaacdetail">`appleAACDetail`</a>

```swift
var appleAACDetail: String? = nil
```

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

- `enum` [`MediaToolPaths`](/CodecLab/it/mediatoolpaths/)

  Dove CodecLab cerca FFmpeg e FFprobe: nella cartella in cui li installa Homebrew sui Mac con chip Apple, `/opt/homebrew/bin`.

- `struct` [`AppError`](/CodecLab/it/apperror/)

  Un errore con un messaggio già pronto da mostrare all'utente, in italiano e senza dettagli tecnici superflui.

- `protocol` [`MediaServices`](/CodecLab/it/mediaservices/)

  Le operazioni che eseguono FFmpeg o FFprobe, usate da [`AppViewModel`](/CodecLab/it/appviewmodel/) e [`JobFactory`](/CodecLab/it/jobfactory/).

- `struct` [`FFmpegServices`](/CodecLab/it/ffmpegservices/)

  I servizi veri, che eseguono FFmpeg e FFprobe.
