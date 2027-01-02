---
title: "CurveKey"
kind: struct
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Models/EncodingSettings.swift#L356-L399"
---

L'identità di una curva qualità/bitrate: tutto ciò che distingue una configurazione, tranne il valore di bitrate, CRF o QP che varia lungo la curva.

```swift
struct CurveKey: Hashable, Comparable
```

## Panoramica

Raggruppa i punti dei grafici, abbina le curve del BD-rate e indicizza la classifica. È separata dal nome mostrato ([`curveSeriesName`](/CodecLab/it/encodingsettings/#curveseriesname)): cambiare un testo dell'interfaccia, o tradurlo, non cambia i raggruppamenti.

## Inizializzatori

### <a id="init(_:)" href="#init(_:)">`init(_:)`</a>

```swift
init(_ settings: EncodingSettings)
```

La chiave delle impostazioni indicate.

## Proprietà

### <a id="codec" href="#codec">`codec`</a>

```swift
let codec: VideoCodec
```

Il codec.

### <a id="profile" href="#profile">`profile`</a>

```swift
let profile: VideoProfile
```

Il profilo.

### <a id="backend" href="#backend">`backend`</a>

```swift
let backend: EncodingBackend
```

Codifica hardware o software.

### <a id="gopsize" href="#gopsize">`gopSize`</a>

```swift
let gopSize: Int
```

La distanza massima tra due fotogrammi chiave.

### <a id="bframecount" href="#bframecount">`bFrameCount`</a>

```swift
let bFrameCount: Int?
```

I B-frame; `nil` via hardware, dove non si configurano.

### <a id="ratecontrol" href="#ratecontrol">`rateControl`</a>

```swift
let rateControl: EncodingRateControlMode
```

Il controllo del rate effettivamente usato.

### <a id="twopass" href="#twopass">`twoPass`</a>

```swift
let twoPass: Bool
```

Vero per le codifiche in due passate.

## Metodi di tipo

### <a id="&lt;(lhs:rhs:)" href="#%3C(lhs:rhs:)">`<(lhs:rhs:)`</a>

```swift
static func < (lhs: CurveKey, rhs: CurveKey) -> Bool
```

Vero se la prima curva va elencata prima della seconda: per codec, profilo, encoder, GOP, B-frame e controllo del rate.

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
