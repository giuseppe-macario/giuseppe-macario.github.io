---
title: "EncodingService"
kind: struct
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Services/EncodingService.swift#L42-L375"
---

La codifica di un video con FFmpeg, secondo le impostazioni di un esperimento.

```swift
struct EncodingService
```

## Panoramica

Traduce [`EncodingSettings`](/CodecLab/it/encodingsettings/) negli argomenti di FFmpeg (encoder, profilo, controllo del bitrate, GOP, B-frame, audio, spezzone), esegue le due passate quando servono, scrive prima un file parziale che diventa definitivo solo a codifica riuscita, e infine misura il file prodotto con FFprobe. Per x264 e x265 raccoglie anche il QP di ogni fotogramma dai loro log.

## Metodi

### <a id="encode(settings:sourceurl:outputurl:processcontrol:elapsedduration:onprogress:)" href="#encode(settings:sourceurl:outputurl:processcontrol:elapsedduration:onprogress:)">`encode(settings:sourceURL:outputURL:processControl:elapsedDuration:onProgress:)`</a>

```swift
func encode(
    settings: EncodingSettings,
    sourceURL: URL,
    outputURL: URL,
    processControl: FFmpegProcessControl,
    elapsedDuration: () -> TimeInterval,
    onProgress: @escaping @Sendable (Double) -> Void
) async throws -> EncodingServiceOutput
```

Codifica il video secondo le impostazioni e misura il file prodotto.

#### Parametri

- `settings`

  Le impostazioni di codifica.

- `sourceURL`

  Il file originale.

- `outputURL`

  La destinazione.

- `processControl`

  Il controllo per pausa e annullamento.

- `elapsedDuration`

  Restituisce il tempo di lavoro trascorso, escluse le pause. Il tempo di codifica salvato è quello dei soli processi di FFmpeg che codificano: le letture con FFprobe prima e dopo non contano, perché falserebbero il confronto tra encoder.

- `onProgress`

  Chiamata con l'avanzamento (0–1), da un thread secondario.

#### Restituisce

Il nome, il bookmark e le misure del file prodotto.

#### Errori

[`AppError`](/CodecLab/it/apperror/) se l'originale non ha video, se l'audio non può essere copiato o se FFmpeg fallisce; `CancellationError` se la codifica viene annullata.

## Metodi di tipo

### <a id="partialurl(for:)" href="#partialurl(for:)">`partialURL(for:)`</a>

```swift
static func partialURL(for outputURL: URL) -> URL
```

Il file in cui FFmpeg scrive durante la codifica, nascosto nella stessa cartella della destinazione.

Diventa il file finale solo se la codifica riesce: un errore o un annullamento non toccano quindi un eventuale risultato precedente.

#### Parametri

- `outputURL`

  La destinazione della codifica.

#### Restituisce

Per esempio `.video.mp4.partial` accanto a `video.mp4`.

### <a id="moveintoplace(_:to:)" href="#moveintoplace(_:to:)">`moveIntoPlace(_:to:)`</a>

```swift
static func moveIntoPlace(
    _ partialURL: URL,
    to outputURL: URL
) throws
```

Mette il file temporaneo di una codifica riuscita al posto della destinazione.

#### Parametri

- `partialURL`

  Il file temporaneo.

- `outputURL`

  La destinazione, che viene sostituita se esiste già.

#### Errori

Un errore se lo spostamento non riesce.

### <a id="arguments(settings:sourceurl:destinationurl:csvurl:twopass:)" href="#arguments(settings:sourceurl:destinationurl:csvurl:twopass:)">`arguments(settings:sourceURL:destinationURL:csvURL:twoPass:)`</a>

```swift
static func arguments(
    settings: EncodingSettings,
    sourceURL: URL,
    destinationURL: URL,
    csvURL: URL?,
    twoPass: TwoPass? = nil
) -> [String]
```

Gli argomenti di FFmpeg per una codifica video.

#### Parametri

- `settings`

  Le impostazioni di codifica.

- `sourceURL`

  Il file originale.

- `destinationURL`

  Il file da scrivere (quello temporaneo).

- `csvURL`

  Dove libx265 deve scrivere il QP per fotogramma; `nil` per gli altri encoder.

- `twoPass`

  La passata, per le codifiche in due passate; `nil` per quelle in una passata.

#### Restituisce

Gli argomenti, nell'ordine richiesto da FFmpeg.

## Struttura <a id="twopass" href="#twopass">`TwoPass`</a>

```swift
struct TwoPass
```

Una passata di una codifica in due passate (solo encoder software, controllo a bitrate).

## Proprietà di TwoPass

### <a id="twopass/number" href="#twopass/number">`number`</a>

```swift
let number: Int
```

1: analizza il video e scrive le statistiche; 2: codifica usandole.

### <a id="twopass/statsurl" href="#twopass/statsurl">`statsURL`</a>

```swift
let statsURL: URL
```

Il file delle statistiche: per x264 il prefisso dei suoi file, per x265 il file stesso.

## Vedi anche

### Codifica e strumenti esterni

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

- `protocol` [`MediaServices`](/CodecLab/it/mediaservices/)

  Le operazioni che eseguono FFmpeg o FFprobe, usate da [`AppViewModel`](/CodecLab/it/appviewmodel/) e [`JobFactory`](/CodecLab/it/jobfactory/).

- `struct` [`FFmpegServices`](/CodecLab/it/ffmpegservices/)

  I servizi veri, che eseguono FFmpeg e FFprobe.
