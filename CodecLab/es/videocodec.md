---
title: "VideoCodec"
kind: enum
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Models/EncodingSettings.swift#L11-L48"
---

Los códecs de vídeo que CodecLab sabe usar: H.264 (también llamado AVC), el más extendido, y H.265 (HEVC), más reciente y eficiente.

```swift
enum VideoCodec: String, Codable, CaseIterable, Identifiable
```

## Descripción general

Cada códec se puede usar por hardware (VideoToolbox) o por software (x264 para H.264, x265 para HEVC): el nombre del codificador para FFmpeg depende de ambas elecciones.

## Casos

### <a id="h264" href="#h264">`h264`</a>

```swift
case h264
```

H.264 / AVC.

### <a id="hevc" href="#hevc">`hevc`</a>

```swift
case hevc
```

H.265 / HEVC.

## Propiedades

### <a id="id" href="#id">`id`</a>

```swift
var id: String { get }
```

El identificador del códec, guardado en los archivos JSON.

### <a id="title" href="#title">`title`</a>

```swift
var title: String { get }
```

El nombre del códec mostrado al usuario.

### <a id="profiles" href="#profiles">`profiles`</a>

```swift
var profiles: [VideoProfile] { get }
```

Los perfiles disponibles para el códec, en el orden en que se proponen.

## Métodos

### <a id="encodername(using:)" href="#encodername(using:)">`encoderName(using:)`</a>

```swift
func encoderName(using backend: EncodingBackend) -> String
```

El nombre del codificador de FFmpeg para este códec.

#### Parámetros

- `backend`

  Codificación por hardware (VideoToolbox) o por software (x264, x265).

#### Devuelve

El valor de la opción `-c:v`, por ejemplo `libx264` o `hevc_videotoolbox`.

## Véase también

### Experimentos y ajustes de codificación

- `struct` [`EncodingExperiment`](/CodecLab/es/encodingexperiment/)

  Un experimento de vídeo: un archivo original, los ajustes con los que codificarlo y, después de la codificación, el archivo producido con sus medidas.

- `struct` [`EncodingSettings`](/CodecLab/es/encodingsettings/)

  Todos los ajustes de una codificación de vídeo: códec, perfil, codificador, control del bitrate, GOP, fotogramas B, audio y fragmento opcional.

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

- `struct` [`AudioExperiment`](/CodecLab/es/audioexperiment/)

  Un experimento de audio: solo la pista de audio de un archivo, codificada en AAC a un bitrate determinado.

- `enum` [`AudioEncoder`](/CodecLab/es/audioencoder/)

  Los dos codificadores AAC que compara Experimentos de audio: el interno de FFmpeg y el de Apple (AudioToolbox), el mismo que usa macOS.

- `struct` [`AudioOutputInfo`](/CodecLab/es/audiooutputinfo/)

  Las medidas del archivo .m4a producido por un experimento de audio: tamaño, bitrate efectivo, duración y tiempo de codificación.
