---
title: "ExperimentStatus"
kind: enum
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Models/EncodingExperiment.swift#L12-L28"
---

Lo stato di un esperimento video o audio: pronto, completato o fallito.

```swift
enum ExperimentStatus: String, Codable, CaseIterable
```

## Panoramica

Lo stato salvato non dice se l'esperimento è in coda o in codifica in questo momento: quell'informazione è nella coda dei lavori ([`JobQueue`](/CodecLab/it/jobqueue/)), da cui le viste la ricavano. Così, se l'app viene chiusa durante una codifica, al riavvio l'esperimento torna semplicemente «Pronto».

## Casi

### <a id="ready" href="#ready">`ready`</a>

```swift
case ready
```

Creato, ma non ancora codificato (o codifica annullata).

### <a id="completed" href="#completed">`completed`</a>

```swift
case completed
```

Codifica riuscita: il file prodotto è disponibile.

### <a id="failed" href="#failed">`failed`</a>

```swift
case failed
```

L'ultima codifica è fallita e non c'è un risultato precedente valido.

## Proprietà

### <a id="title" href="#title">`title`</a>

```swift
var title: String { get }
```

Il nome dello stato mostrato all'utente.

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

- `struct` [`EncodingOutputInfo`](/CodecLab/it/encodingoutputinfo/)

  Le misure del video prodotto da una codifica riuscita: dimensione del file, durata, bitrate effettivo e tempo impiegato.

- `struct` [`AudioExperiment`](/CodecLab/it/audioexperiment/)

  Un esperimento audio: la sola traccia audio di un file, codificata in AAC a un certo bitrate.

- `enum` [`AudioEncoder`](/CodecLab/it/audioencoder/)

  I due encoder AAC che Esperimenti audio mette a confronto: quello interno di FFmpeg e quello di Apple (AudioToolbox), lo stesso usato da macOS.

- `struct` [`AudioOutputInfo`](/CodecLab/it/audiooutputinfo/)

  Le misure del file .m4a prodotto da un esperimento audio: dimensione, bitrate effettivo, durata e tempo di codifica.
