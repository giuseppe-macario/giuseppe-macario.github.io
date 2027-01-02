---
title: "EncodingOutputInfo"
kind: struct
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Models/EncodingExperiment.swift#L36-L49"
---

Las medidas del vídeo producido por una codificación lograda: tamaño del archivo, duración, bitrate efectivo y tiempo empleado.

```swift
struct EncodingOutputInfo: Codable, Equatable
```

## Descripción general

El bitrate efectivo puede diferir del solicitado: es el que cuenta en los gráficos y en el informe. El QP de cada fotograma de las codificaciones por software no está aquí, sino en un archivo aparte que se lee solo cuando hace falta (véase [`FrameDataStore`](/CodecLab/es/framedatastore/)).

## Propiedades

### <a id="filesizebytes" href="#filesizebytes">`fileSizeBytes`</a>

```swift
var fileSizeBytes: Int64?
```

El tamaño del archivo, en bytes.

### <a id="durationseconds" href="#durationseconds">`durationSeconds`</a>

```swift
var durationSeconds: Double?
```

La duración del vídeo producido, en segundos.

### <a id="encodingdurationseconds" href="#encodingdurationseconds">`encodingDurationSeconds`</a>

```swift
var encodingDurationSeconds: Double?
```

El tiempo empleado en la codificación, en segundos, sin contar las pausas.

### <a id="videobitratebitspersecond" href="#videobitratebitspersecond">`videoBitrateBitsPerSecond`</a>

```swift
var videoBitrateBitsPerSecond: Int64?
```

El bitrate efectivo de la pista de vídeo, en bits por segundo.

### <a id="audiobitratebitspersecond" href="#audiobitratebitspersecond">`audioBitrateBitsPerSecond`</a>

```swift
var audioBitrateBitsPerSecond: Int64?
```

El bitrate efectivo de la pista de audio, en bits por segundo.

### <a id="totalbitratebitspersecond" href="#totalbitratebitspersecond">`totalBitrateBitsPerSecond`</a>

```swift
var totalBitrateBitsPerSecond: Int64?
```

El bitrate total del archivo, en bits por segundo.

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

- `struct` [`AudioExperiment`](/CodecLab/es/audioexperiment/)

  Un experimento de audio: solo la pista de audio de un archivo, codificada en AAC a un bitrate determinado.

- `enum` [`AudioEncoder`](/CodecLab/es/audioencoder/)

  Los dos codificadores AAC que compara Experimentos de audio: el interno de FFmpeg y el de Apple (AudioToolbox), el mismo que usa macOS.

- `struct` [`AudioOutputInfo`](/CodecLab/es/audiooutputinfo/)

  Las medidas del archivo .m4a producido por un experimento de audio: tamaño, bitrate efectivo, duración y tiempo de codificación.
