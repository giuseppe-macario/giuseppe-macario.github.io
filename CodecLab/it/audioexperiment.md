---
title: "AudioExperiment"
kind: struct
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Models/EncodingExperiment.swift#L156-L198"
---

Un esperimento audio: la sola traccia audio di un file, codificata in AAC a un certo bitrate.

```swift
struct AudioExperiment: Identifiable, Codable
```

## Panoramica

Serve a misurare quanto pesa l'audio e quanto devia dal bitrate richiesto, con i due encoder. L'audio si studia separatamente dal video: la dimensione di un file completo è la somma delle due parti, quindi non serve codificare ogni combinazione di video e audio.

## Inizializzatori

### <a id="init(source:encoder:bitratekbps:clip:)" href="#init(source:encoder:bitratekbps:clip:)">`init(source:encoder:bitrateKbps:clip:)`</a>

```swift
init(
    source: MediaLibraryItem,
    encoder: AudioEncoder,
    bitrateKbps: Int,
    clip: ClipRange?
)
```

Crea un esperimento audio pronto per la codifica.

#### Parametri

- `source`

  Il file originale, preso dalla Libreria.

- `encoder`

  L'encoder AAC da usare.

- `bitrateKbps`

  Il bitrate obiettivo, in kb/s.

- `clip`

  La parte del file da codificare; `nil` per il file intero.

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

Il nome del file originale.

### <a id="sourcebookmarkdata" href="#sourcebookmarkdata">`sourceBookmarkData`</a>

```swift
var sourceBookmarkData: Data
```

Il bookmark del file originale.

### <a id="encoder" href="#encoder">`encoder`</a>

```swift
let encoder: AudioEncoder
```

L'encoder AAC usato.

### <a id="bitratekbps" href="#bitratekbps">`bitrateKbps`</a>

```swift
let bitrateKbps: Int
```

Il bitrate obiettivo, in kb/s.

### <a id="clip" href="#clip">`clip`</a>

```swift
let clip: ClipRange?
```

La parte del file da codificare; `nil` per il file intero.

### <a id="status" href="#status">`status`</a>

```swift
var status: ExperimentStatus = .ready
```

Lo stato salvato dell'esperimento.

### <a id="outputbookmarkdata" href="#outputbookmarkdata">`outputBookmarkData`</a>

```swift
var outputBookmarkData: Data?
```

Il bookmark del file .m4a prodotto.

### <a id="output" href="#output">`output`</a>

```swift
var output: AudioOutputInfo?
```

Le misure del file prodotto, presenti dopo una codifica riuscita.

## Proprietà di tipo

### <a id="seriesbitrateskbps" href="#seriesbitrateskbps">`seriesBitratesKbps`</a>

```swift
static let seriesBitratesKbps = [64, 96, 128, 192, 256]
```

I bitrate (kb/s) di una serie audio.

## Metodi di tipo

### <a id="averagemeasuredkbps(_:)" href="#averagemeasuredkbps(_:)">`averageMeasuredKbps(_:)`</a>

```swift
static func averageMeasuredKbps(_ experiments: [AudioExperiment]) -> [Int: Double]
```

Il bitrate misurato per ogni bitrate obiettivo, in media tra gli encoder.

#### Parametri

- `experiments`

  Gli esperimenti audio; quelli non ancora codificati non contano.

#### Restituisce

Il bitrate misurato medio, in kb/s, per bitrate obiettivo.

## Vedi anche

### Esperimenti e impostazioni di codifica

- `struct` [`EncodingExperiment`](/CodecLab/it/encodingexperiment/)

  Un esperimento video: un file originale, le impostazioni con cui codificarlo e, dopo la codifica, il file prodotto con le sue misure.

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

- `enum` [`AudioEncoder`](/CodecLab/it/audioencoder/)

  I due encoder AAC che Esperimenti audio mette a confronto: quello interno di FFmpeg e quello di Apple (AudioToolbox), lo stesso usato da macOS.

- `struct` [`AudioOutputInfo`](/CodecLab/it/audiooutputinfo/)

  Le misure del file .m4a prodotto da un esperimento audio: dimensione, bitrate effettivo, durata e tempo di codifica.
