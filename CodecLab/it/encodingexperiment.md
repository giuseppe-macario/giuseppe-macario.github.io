---
title: "EncodingExperiment"
kind: struct
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Models/EncodingExperiment.swift#L81-L127"
---

Un esperimento video: un file originale, le impostazioni con cui codificarlo e, dopo la codifica, il file prodotto con le sue misure.

```swift
struct EncodingExperiment: Identifiable, Codable
```

## Panoramica

È l'unità di lavoro di Esperimenti video: si crea singolarmente o in gruppo con «Crea serie», si codifica, e poi si analizza in Analisi qualità. Gli esperimenti di una serie condividono lo stesso [`seriesID`](/CodecLab/it/encodingexperiment/#seriesid) e il bitrate della codifica di prova da cui è stata ricavata la scala.

I file vengono ritrovati tramite bookmark, così restano raggiungibili anche se vengono spostati o rinominati.

## Inizializzatori

### <a id="init(source:settings:)" href="#init(source:settings:)">`init(source:settings:)`</a>

```swift
init(
    source: MediaLibraryItem,
    settings: EncodingSettings
)
```

Crea un esperimento pronto per la codifica.

#### Parametri

- `source`

  Il file originale, preso dalla Libreria.

- `settings`

  Le impostazioni di codifica.

## Proprietà

### <a id="id" href="#id">`id`</a>

```swift
let id: UUID
```

L'identificativo dell'esperimento.

### <a id="sourcevideoid" href="#sourcevideoid">`sourceVideoID`</a>

```swift
let sourceVideoID: UUID
```

L'identificativo del file originale nella Libreria ([`id`](/CodecLab/it/medialibraryitem/#id)).

### <a id="sourcename" href="#sourcename">`sourceName`</a>

```swift
let sourceName: String
```

Il nome del file originale, mostrato anche se il file non è più raggiungibile.

### <a id="sourcebookmarkdata" href="#sourcebookmarkdata">`sourceBookmarkData`</a>

```swift
var sourceBookmarkData: Data
```

Il bookmark del file originale.

### <a id="createdat" href="#createdat">`createdAt`</a>

```swift
let createdAt: Date
```

La data di creazione dell'esperimento.

### <a id="settings" href="#settings">`settings`</a>

```swift
var settings: EncodingSettings
```

Le impostazioni di codifica.

### <a id="status" href="#status">`status`</a>

```swift
var status: ExperimentStatus
```

Lo stato salvato dell'esperimento.

### <a id="outputfilename" href="#outputfilename">`outputFileName`</a>

```swift
var outputFileName: String?
```

Il nome del file prodotto, presente dopo una codifica riuscita.

### <a id="outputbookmarkdata" href="#outputbookmarkdata">`outputBookmarkData`</a>

```swift
var outputBookmarkData: Data?
```

Il bookmark del file prodotto.

### <a id="outputinfo" href="#outputinfo">`outputInfo`</a>

```swift
var outputInfo: EncodingOutputInfo?
```

Le misure del file prodotto.

### <a id="seriesid" href="#seriesid">`seriesID`</a>

```swift
var seriesID: UUID? = nil
```

L'identificativo comune a tutti gli esperimenti creati insieme da «Crea serie»; `nil` per quelli creati singolarmente.

### <a id="seriesreferencekbps" href="#seriesreferencekbps">`seriesReferenceKbps`</a>

```swift
var seriesReferenceKbps: Double? = nil
```

Per gli esperimenti di una serie, il bitrate della codifica di prova da cui è stata ricavata la scala (vedi [`ComplexityProbe`](/CodecLab/it/complexityprobe/)), in kb/s.

## Vedi anche

### Esperimenti e impostazioni di codifica

- `struct` [`EncodingSettings`](/CodecLab/it/encodingsettings/)

  Tutte le impostazioni di una codifica video: codec, profilo, encoder, controllo del bitrate, GOP, B-frame, audio ed eventuale spezzone.

- `enum` [`VideoCodec`](/CodecLab/it/videocodec/)

  I codec video che CodecLab sa usare: H.264 (detto anche AVC), il più diffuso, e H.265 (HEVC), più recente ed efficiente.

- `enum` [`VideoProfile`](/CodecLab/it/videoprofile/)

  Il profilo di codifica: l'insieme di strumenti di compressione che l'encoder può usare.

- `enum` [`EncodingBackend`](/CodecLab/it/encodingbackend/)

  Dove avviene la codifica: sul blocco video del chip Apple (hardware, tramite VideoToolbox) o sulla CPU (software, con x264 e x265).

- `enum` [`EncodingRateControlMode`](/CodecLab/it/encodingratecontrolmode/)

  Il modo in cui l'encoder decide quanti bit usare.

- `enum` [`AudioEncodingMode`](/CodecLab/it/audioencodingmode/)

  Che cosa fare della traccia audio quando si codifica un video: copiarla così com'è, senza perdita e senza tempo aggiuntivo, oppure ricodificarla in AAC a un bitrate scelto.

- `struct` [`ClipRange`](/CodecLab/it/cliprange/)

  La parte del file da usare negli esperimenti: un inizio e una durata, in secondi.

- `enum` [`ComparisonSeries`](/CodecLab/it/comparisonseries/)

  Le otto codifiche di «Crea serie»: lo stesso codec via hardware e via software, agli stessi quattro bitrate.

- `struct` [`CurveKey`](/CodecLab/it/curvekey/)

  L'identità di una curva qualità/bitrate: tutto ciò che distingue una configurazione, tranne il valore di bitrate, CRF o QP che varia lungo la curva.

- `enum` [`ExperimentStatus`](/CodecLab/it/experimentstatus/)

  Lo stato di un esperimento video o audio: pronto, completato o fallito.

- `struct` [`EncodingOutputInfo`](/CodecLab/it/encodingoutputinfo/)

  Le misure del video prodotto da una codifica riuscita: dimensione del file, durata, bitrate effettivo e tempo impiegato.

- `struct` [`AudioExperiment`](/CodecLab/it/audioexperiment/)

  Un esperimento audio: la sola traccia audio di un file, codificata in AAC a un certo bitrate.

- `enum` [`AudioEncoder`](/CodecLab/it/audioencoder/)

  I due encoder AAC che Esperimenti audio mette a confronto: quello interno di FFmpeg e quello di Apple (AudioToolbox), lo stesso usato da macOS.

- `struct` [`AudioOutputInfo`](/CodecLab/it/audiooutputinfo/)

  Le misure del file .m4a prodotto da un esperimento audio: dimensione, bitrate effettivo, durata e tempo di codifica.
