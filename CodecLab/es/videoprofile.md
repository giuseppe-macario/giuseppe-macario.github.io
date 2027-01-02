---
title: "VideoProfile"
kind: enum
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Models/EncodingSettings.swift#L54-L76"
---

El perfil de codificación: el conjunto de herramientas de compresión que el codificador puede usar.

```swift
enum VideoProfile: String, Codable, CaseIterable, Identifiable
```

## Descripción general

No es un nivel de calidad, sino de compatibilidad: un perfil más rico comprime mejor, pero requiere un reproductor que lo admita. Para H.264: Baseline, Main y High; para HEVC: Main y Main 10 (10 bits).

## Casos

### <a id="baseline" href="#baseline">`baseline`</a>

```swift
case baseline
```

H.264 Baseline: sin fotogramas B ni CABAC.

### <a id="main" href="#main">`main`</a>

```swift
case main
```

H.264 Main o HEVC Main (8 bits).

### <a id="high" href="#high">`high`</a>

```swift
case high
```

H.264 High: añade la transformada 8×8.

### <a id="main10" href="#main10">`main10`</a>

```swift
case main10
```

HEVC Main 10: vídeo de 10 bits.

## Propiedades

### <a id="id" href="#id">`id`</a>

```swift
var id: String { get }
```

El nombre del perfil para FFmpeg (opción `-profile:v`).

### <a id="title" href="#title">`title`</a>

```swift
var title: String { get }
```

El nombre del perfil mostrado al usuario.

## Véase también

### Experimentos y ajustes de codificación

- `struct` [`EncodingExperiment`](/CodecLab/es/encodingexperiment/)

  Un experimento de vídeo: un archivo original, los ajustes con los que codificarlo y, después de la codificación, el archivo producido con sus medidas.

- `struct` [`EncodingSettings`](/CodecLab/es/encodingsettings/)

  Todos los ajustes de una codificación de vídeo: códec, perfil, codificador, control del bitrate, GOP, fotogramas B, audio y fragmento opcional.

- `enum` [`VideoCodec`](/CodecLab/es/videocodec/)

  Los códecs de vídeo que CodecLab sabe usar: H.264 (también llamado AVC), el más extendido, y H.265 (HEVC), más reciente y eficiente.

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
