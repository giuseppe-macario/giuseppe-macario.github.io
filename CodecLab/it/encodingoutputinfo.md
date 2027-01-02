---
title: "EncodingOutputInfo"
kind: struct
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Models/EncodingExperiment.swift#L36-L49"
---

Le misure del video prodotto da una codifica riuscita: dimensione del file, durata, bitrate effettivo e tempo impiegato.

```swift
struct EncodingOutputInfo: Codable, Equatable
```

## Panoramica

Il bitrate effettivo può differire da quello richiesto: è quello che conta nei grafici e nella relazione. Il QP di ogni fotogramma delle codifiche software non sta qui ma in un file a parte, letto solo quando serve (vedi [`FrameDataStore`](/CodecLab/it/framedatastore/)).

## Proprietà

### <a id="filesizebytes" href="#filesizebytes">`fileSizeBytes`</a>

```swift
var fileSizeBytes: Int64?
```

La dimensione del file, in byte.

### <a id="durationseconds" href="#durationseconds">`durationSeconds`</a>

```swift
var durationSeconds: Double?
```

La durata del video prodotto, in secondi.

### <a id="encodingdurationseconds" href="#encodingdurationseconds">`encodingDurationSeconds`</a>

```swift
var encodingDurationSeconds: Double?
```

Il tempo impiegato per la codifica, in secondi, escluse le pause.

### <a id="videobitratebitspersecond" href="#videobitratebitspersecond">`videoBitrateBitsPerSecond`</a>

```swift
var videoBitrateBitsPerSecond: Int64?
```

Il bitrate effettivo della traccia video, in bit al secondo.

### <a id="audiobitratebitspersecond" href="#audiobitratebitspersecond">`audioBitrateBitsPerSecond`</a>

```swift
var audioBitrateBitsPerSecond: Int64?
```

Il bitrate effettivo della traccia audio, in bit al secondo.

### <a id="totalbitratebitspersecond" href="#totalbitratebitspersecond">`totalBitrateBitsPerSecond`</a>

```swift
var totalBitrateBitsPerSecond: Int64?
```

Il bitrate complessivo del file, in bit al secondo.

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

- `struct` [`AudioExperiment`](/CodecLab/it/audioexperiment/)

  Un esperimento audio: la sola traccia audio di un file, codificata in AAC a un certo bitrate.

- `enum` [`AudioEncoder`](/CodecLab/it/audioencoder/)

  I due encoder AAC che Esperimenti audio mette a confronto: quello interno di FFmpeg e quello di Apple (AudioToolbox), lo stesso usato da macOS.

- `struct` [`AudioOutputInfo`](/CodecLab/it/audiooutputinfo/)

  Le misure del file .m4a prodotto da un esperimento audio: dimensione, bitrate effettivo, durata e tempo di codifica.
