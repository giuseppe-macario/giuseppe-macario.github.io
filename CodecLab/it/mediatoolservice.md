---
title: "MediaToolService"
kind: struct
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Services/MediaTools.swift#L62-L226"
---

La verifica, all'avvio, che sul Mac ci sia tutto ciò che serve a CodecLab.

```swift
struct MediaToolService
```

## Panoramica

Controlla che FFmpeg e FFprobe esistano e ne legge le versioni, prova a codificare un fotogramma con gli encoder hardware (sono sempre elencati, ma funzionano solo se il chip li supporta) e cerca libvmaf e l'encoder AAC di Apple negli elenchi di FFmpeg. Il risultato compare in Sistema e, se manca qualcosa di essenziale, in un avviso in cima a ogni sezione.

## Metodi

### <a id="check()" href="#check()">`check()`</a>

```swift
func check() async throws -> MediaToolStatus
```

Verifica gli strumenti: versioni, encoder hardware, libvmaf e AAC di AudioToolbox.

#### Restituisce

Lo stato di ciascun componente.

#### Errori

[`AppError`](/CodecLab/it/apperror/) se FFmpeg o FFprobe mancano o non si avviano.

## Metodi di tipo

### <a id="description(of:in:)" href="#description(of:in:)">`description(of:in:)`</a>

```swift
static func description(
    of name: String,
    in lines: [Substring]
) -> String?
```

La descrizione di un componente in un elenco di FFmpeg; `nil` se il componente non c'è.

Le righe sono del tipo " V....D h264_videotoolbox VideoToolbox H.264 Encoder (codec h264)" oppure " ... libvmaf VV->V Calculate the VMAF between two video streams.": il nome è la seconda parola; nei filtri, dopo il nome, c'è anche il tipo di ingressi e uscite ("VV->V").

#### Parametri

- `name`

  Il nome del componente, per esempio `libvmaf` o `aac_at`.

- `lines`

  Le righe dell'elenco.

### <a id="homebrewversion(of:)" href="#homebrewversion(of:)">`homebrewVersion(of:)`</a>

```swift
static func homebrewVersion(of package: String) -> String?
```

La versione di un pacchetto Homebrew, dal nome della sua cartella in /opt/homebrew/Cellar (la più recente, se ce n'è più d'una); `nil` se il pacchetto non è installato così.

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
