---
title: "FFprobeService"
kind: struct
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Services/FFprobeService.swift#L12-L180"
---

La lettura delle informazioni di un file con FFprobe: tracce, contenitore, pacchetti e tipi di fotogramma.

```swift
struct FFprobeService: Sendable
```

## Panoramica

È usata ogni volta che CodecLab deve sapere qualcosa di un file: quando lo si aggiunge alla Libreria, quando si misura un file codificato, quando si scansionano i fotogrammi. L'analisi CBR/VBR del bitrate è in un'estensione, nel file BitrateAnalysis.swift.

## Metodi

### <a id="probe(_:)" href="#probe(_:)">`probe(_:)`</a>

```swift
func probe(_ mediaURL: URL) async throws -> FFprobeDocument
```

Legge il formato e le tracce di un file.

#### Parametri

- `mediaURL`

  Il file da esaminare.

#### Restituisce

Le informazioni restituite da FFprobe.

#### Errori

Un errore se FFprobe non riesce a leggere il file.

### <a id="countvideoframes(_:processcontrol:)" href="#countvideoframes(_:processcontrol:)">`countVideoFrames(_:processControl:)`</a>

```swift
func countVideoFrames(
    _ mediaURL: URL,
    processControl: FFmpegProcessControl? = nil
) async throws -> Int?
```

Conta i fotogrammi della prima traccia video decodificandoli tutti: lento, ma esatto.

#### Parametri

- `mediaURL`

  Il file da esaminare.

- `processControl`

  Il controllo del lavoro, per pausa e annullamento; `nil` fuori dalla coda.

#### Restituisce

Il numero di fotogrammi, o `nil` se FFprobe non lo restituisce.

#### Errori

Un errore se FFprobe non riesce a leggere il file.

### <a id="frametypesummary(_:processcontrol:)" href="#frametypesummary(_:processcontrol:)">`frameTypeSummary(_:processControl:)`</a>

```swift
func frameTypeSummary(
    _ mediaURL: URL,
    processControl: FFmpegProcessControl? = nil
) async throws -> VideoFrameTypeSummary
```

Conta i fotogrammi I, P e B della prima traccia video.

#### Parametri

- `mediaURL`

  Il file da esaminare.

- `processControl`

  Il controllo del lavoro, per pausa e annullamento; `nil` fuori dalla coda.

#### Restituisce

Quanti fotogrammi ci sono di ciascun tipo.

#### Errori

Un errore se FFprobe non riesce a leggere il file.

### <a id="frametypes(_:processcontrol:)" href="#frametypes(_:processcontrol:)">`frameTypes(_:processControl:)`</a>

```swift
func frameTypes(
    _ mediaURL: URL,
    processControl: FFmpegProcessControl? = nil
) async throws -> [String]
```

Il tipo di ogni fotogramma della prima traccia video, nell'ordine di visualizzazione.

Richiede la decodifica del video: per i file lunghi è lento.

#### Parametri

- `mediaURL`

  Il file da esaminare.

- `processControl`

  Il controllo del lavoro, per pausa e annullamento; `nil` fuori dalla coda.

#### Restituisce

"I", "P" o "B" per ogni fotogramma; "?" per i tipi sconosciuti.

#### Errori

Un errore se FFprobe non riesce a leggere il file.

### <a id="framesizes(_:processcontrol:)" href="#framesizes(_:processcontrol:)">`frameSizes(_:processControl:)`</a>

```swift
func frameSizes(
    _ mediaURL: URL,
    processControl: FFmpegProcessControl? = nil
) async throws -> [Int]
```

La dimensione di ogni fotogramma della prima traccia video, nell'ordine di visualizzazione.

Legge solo i pacchetti, senza decodificare il video: è veloce anche per i file lunghi e funziona con qualsiasi encoder, VideoToolbox compreso.

#### Parametri

- `mediaURL`

  Il file da esaminare.

- `processControl`

  Il controllo del lavoro, per pausa e annullamento; `nil` fuori dalla coda.

#### Restituisce

La dimensione di ogni fotogramma, in byte.

#### Errori

Un errore se FFprobe non riesce a leggere il file.

### <a id="analyzebitrate(_:streams:)" href="#analyzebitrate(_:streams:)">`analyzeBitrate(_:streams:)`</a>

```swift
func analyzeBitrate(
    _ mediaURL: URL,
    streams: [FFprobeStream]
) async throws -> [Int: StreamBitrateAnalysis]
```

Analizza il bitrate dei primi 60 secondi di ogni traccia audio e video.

#### Parametri

- `mediaURL`

  Il file da analizzare.

- `streams`

  Le tracce del file, lette da [`probe(_:)`](/CodecLab/it/ffprobeservice/#probe%28_:%29).

#### Restituisce

L'analisi di ogni traccia audio e video, per indice di traccia.

#### Errori

Un errore se FFprobe non riesce a leggere i pacchetti.

## Metodi di tipo

### <a id="sizesindisplayorder(_:)" href="#sizesindisplayorder(_:)">`sizesInDisplayOrder(_:)`</a>

```swift
static func sizesInDisplayOrder(_ packets: [(presentationTime: Double?, sizeBytes: Int)]) -> [Int]
```

Mette le dimensioni dei pacchetti nell'ordine di visualizzazione.

Con i B-frame i pacchetti sono salvati nell'ordine di decodifica, diverso da quello di visualizzazione: si ordinano per istante di presentazione. Se a qualche pacchetto manca l'istante, si lascia l'ordine del file.

#### Parametri

- `packets`

  Istante di presentazione (in secondi) e dimensione di ogni pacchetto, nell'ordine del file.

#### Restituisce

Le dimensioni, nell'ordine di visualizzazione.

### <a id="decodejson(_:from:)" href="#decodejson(_:from:)">`decodeJSON(_:from:)`</a>

```swift
static func decodeJSON<T: Decodable>(
    _ type: T.Type,
    from result: ProcessExecutionResult
) throws -> T
```

Decodifica l'output JSON di FFprobe.

#### Parametri

- `type`

  Il tipo da decodificare.

- `result`

  L'output del processo.

#### Restituisce

Il valore decodificato.

#### Errori

[`AppError`](/CodecLab/it/apperror/) se il JSON non è valido.

### <a id="mpegaudiomode(codecname:framesizes:)" href="#mpegaudiomode(codecname:framesizes:)">`mpegAudioMode(codecName:frameSizes:)`</a>

```swift
static func mpegAudioMode(
    codecName: String,
    frameSizes: [Int64]
) -> StreamBitrateMode?
```

La modalità del bitrate di una traccia MP1, MP2 o MP3, dalle dimensioni dei suoi frame.

La dimensione di un frame MPEG Audio dipende dal bitrate, dalla frequenza di campionamento e da un'unità di riempimento facoltativa (1 byte per Layer II e III, 4 per Layer I), che l'encoder aggiunge ad alcuni frame per tenere esatto il bitrate. Quindi, a bitrate costante, le dimensioni differiscono al più di quell'unità; se differiscono di più, il bitrate cambia.

#### Parametri

- `codecName`

  Il codec secondo FFprobe ("mp1", "mp2", "mp3"…).

- `frameSizes`

  Le dimensioni dei pacchetti, in byte (un pacchetto per frame).

#### Restituisce

CBR o VBR; `nil` se il codec non è MPEG Audio o i frame sono troppo pochi.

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
