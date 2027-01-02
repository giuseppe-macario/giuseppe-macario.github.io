---
title: "AudioExperiment"
kind: struct
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Models/EncodingExperiment.swift#L156-L198"
---

Un experimento de audio: solo la pista de audio de un archivo, codificada en AAC a un bitrate determinado.

```swift
struct AudioExperiment: Identifiable, Codable
```

## Descripción general

Sirve para medir cuánto pesa el audio y cuánto se desvía del bitrate solicitado, con los dos codificadores. El audio se estudia por separado del vídeo: el tamaño de un archivo completo es la suma de las dos partes, así que no hace falta codificar cada combinación de vídeo y audio.

## Inicializadores

### <a id="init(source:encoder:bitratekbps:clip:)" href="#init(source:encoder:bitratekbps:clip:)">`init(source:encoder:bitrateKbps:clip:)`</a>

```swift
init(
    source: MediaLibraryItem,
    encoder: AudioEncoder,
    bitrateKbps: Int,
    clip: ClipRange?
)
```

Crea un experimento de audio listo para la codificación.

#### Parámetros

- `source`

  El archivo original, tomado de la Biblioteca.

- `encoder`

  El codificador AAC que se va a usar.

- `bitrateKbps`

  El bitrate objetivo, en kb/s.

- `clip`

  La parte del archivo que se va a codificar; `nil` para el archivo entero.

## Propiedades

### <a id="id" href="#id">`id`</a>

```swift
let id: UUID
```

El identificador del experimento.

### <a id="sourcevideoid" href="#sourcevideoid">`sourceVideoID`</a>

```swift
let sourceVideoID: UUID
```

El identificador del archivo original en la Biblioteca ([`id`](/CodecLab/es/medialibraryitem/#id)).

### <a id="sourcename" href="#sourcename">`sourceName`</a>

```swift
let sourceName: String
```

El nombre del archivo original.

### <a id="sourcebookmarkdata" href="#sourcebookmarkdata">`sourceBookmarkData`</a>

```swift
var sourceBookmarkData: Data
```

El marcador del archivo original.

### <a id="encoder" href="#encoder">`encoder`</a>

```swift
let encoder: AudioEncoder
```

El codificador AAC usado.

### <a id="bitratekbps" href="#bitratekbps">`bitrateKbps`</a>

```swift
let bitrateKbps: Int
```

El bitrate objetivo, en kb/s.

### <a id="clip" href="#clip">`clip`</a>

```swift
let clip: ClipRange?
```

La parte del archivo que se va a codificar; `nil` para el archivo entero.

### <a id="status" href="#status">`status`</a>

```swift
var status: ExperimentStatus = .ready
```

El estado guardado del experimento.

### <a id="outputbookmarkdata" href="#outputbookmarkdata">`outputBookmarkData`</a>

```swift
var outputBookmarkData: Data?
```

El marcador del archivo .m4a producido.

### <a id="output" href="#output">`output`</a>

```swift
var output: AudioOutputInfo?
```

Las medidas del archivo producido, presentes después de una codificación lograda.

## Propiedades de tipo

### <a id="seriesbitrateskbps" href="#seriesbitrateskbps">`seriesBitratesKbps`</a>

```swift
static let seriesBitratesKbps = [64, 96, 128, 192, 256]
```

Los bitrates (kb/s) de una serie de audio.

## Métodos de tipo

### <a id="averagemeasuredkbps(_:)" href="#averagemeasuredkbps(_:)">`averageMeasuredKbps(_:)`</a>

```swift
static func averageMeasuredKbps(_ experiments: [AudioExperiment]) -> [Int: Double]
```

El bitrate medido para cada bitrate objetivo, en promedio entre los codificadores.

#### Parámetros

- `experiments`

  Los experimentos de audio; los que aún no se han codificado no cuentan.

#### Devuelve

El bitrate medido medio, en kb/s, por bitrate objetivo.

## Véase también

### Experimentos y ajustes de codificación

- `struct` [`EncodingExperiment`](/CodecLab/es/encodingexperiment/)

  Un experimento de vídeo: un archivo original, los ajustes con los que codificarlo y, después de la codificación, el archivo producido con sus medidas.

- `struct` [`EncodingSettings`](/CodecLab/es/encodingsettings/)

  Todos los ajustes de una codificación de vídeo: códec, perfil, codificador, control del bitrate, GOP, fotogramas B, audio y fragmento opcional.

- `enum` [`VideoCodec`](/CodecLab/es/videocodec/)

  Los códecs de vídeo que CodecLab sabe usar: H.264 (también llamado AVC), el más extendido, y H.265 (HEVC), más reciente y eficiente.

- `enum` [`VideoProfile`](/CodecLab/es/videoprofile/)

  El perfil de codificación: el conjunto de herramientas de compresión que el codificador puede usar.

- `enum` [`EncodingBackend`](/CodecLab/es/encodingbackend/)

  Dónde se realiza la codificación: en el bloque de vídeo del chip de Apple (hardware, mediante VideoToolbox) o en la CPU (software, con x264 y x265).

- `enum` [`EncodingRateControlMode`](/CodecLab/es/encodingratecontrolmode/)

  La manera en que el codificador decide cuántos bits usar.

- `enum` [`AudioEncodingMode`](/CodecLab/es/audioencodingmode/)

  Qué hacer con la pista de audio al codificar un vídeo: copiarla tal cual, sin pérdida ni tiempo adicional, o bien recodificarla en AAC a un bitrate elegido.

- `struct` [`ClipRange`](/CodecLab/es/cliprange/)

  La parte del archivo que se usa en los experimentos: un inicio y una duración, en segundos.

- `enum` [`ComparisonSeries`](/CodecLab/es/comparisonseries/)

  Las ocho codificaciones de «Crea serie» (Crear serie): el mismo códec por hardware y por software, a los mismos cuatro bitrates.

- `struct` [`CurveKey`](/CodecLab/es/curvekey/)

  La identidad de una curva calidad/bitrate: todo lo que distingue una configuración, excepto el valor de bitrate, CRF o QP que varía a lo largo de la curva.

- `enum` [`ExperimentStatus`](/CodecLab/es/experimentstatus/)

  El estado de un experimento de vídeo o audio: listo, completado o fallido.

- `struct` [`EncodingOutputInfo`](/CodecLab/es/encodingoutputinfo/)

  Las medidas del vídeo producido por una codificación lograda: tamaño del archivo, duración, bitrate efectivo y tiempo empleado.

- `enum` [`AudioEncoder`](/CodecLab/es/audioencoder/)

  Los dos codificadores AAC que compara Experimentos de audio: el interno de FFmpeg y el de Apple (AudioToolbox), el mismo que usa macOS.

- `struct` [`AudioOutputInfo`](/CodecLab/es/audiooutputinfo/)

  Las medidas del archivo .m4a producido por un experimento de audio: tamaño, bitrate efectivo, duración y tiempo de codificación.
