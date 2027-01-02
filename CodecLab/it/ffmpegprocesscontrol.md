---
title: "FFmpegProcessControl"
kind: class
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Services/MediaTools.swift#L523-L621"
---

Il telecomando del processo FFmpeg in esecuzione: permette di sospenderlo, riprenderlo e terminarlo.

```swift
nonisolated final class FFmpegProcessControl: @unchecked Sendable
```

## Panoramica

I comandi ricevuti prima che il processo parta vengono applicati appena parte. Viene usato sia dall'interfaccia sia dal thread che esegue il processo: l'accesso è protetto da un lock.

## Proprietà

### <a id="ispauserequested" href="#ispauserequested">`isPauseRequested`</a>

```swift
var isPauseRequested: Bool { get }
```

Vero se è stata chiesta una pausa non ancora ripresa, anche senza un processo in corso.

## Metodi

### <a id="install(_:)" href="#install(_:)">`install(_:)`</a>

```swift
func install(_ process: Process)
```

Collega il processo appena avviato, applicando una pausa o un annullamento già richiesti.

#### Parametri

- `process`

  Il processo avviato.

### <a id="clear(_:)" href="#clear(_:)">`clear(_:)`</a>

```swift
func clear(_ process: Process)
```

Scollega il processo terminato.

La pausa richiesta resta valida: un lavoro può eseguire più processi uno dopo l'altro (per esempio le due passate di una codifica), e una pausa chiesta mentre uno termina va applicata al successivo, non persa.

#### Parametri

- `process`

  Il processo terminato; se nel frattempo ne è stato collegato un altro, non succede nulla.

### <a id="pause()" href="#pause()">`pause()`</a>

```swift
func pause()
```

Sospende il processo (segnale SIGSTOP).

### <a id="resume()" href="#resume()">`resume()`</a>

```swift
func resume()
```

Riprende il processo sospeso (segnale SIGCONT).

### <a id="cancel()" href="#cancel()">`cancel()`</a>

```swift
func cancel()
```

Termina il processo e impedisce che un processo collegato in seguito venga eseguito.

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
