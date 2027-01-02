---
title: "CurveKey"
kind: struct
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Models/EncodingSettings.swift#L356-L399"
---

La identidad de una curva calidad/bitrate: todo lo que distingue una configuración, excepto el valor de bitrate, CRF o QP que varía a lo largo de la curva.

```swift
struct CurveKey: Hashable, Comparable
```

## Descripción general

Agrupa los puntos de los gráficos, empareja las curvas del BD-rate e indexa la clasificación. Está separada del nombre mostrado ([`curveSeriesName`](/CodecLab/es/encodingsettings/#curveseriesname)): cambiar un texto de la interfaz, o traducirlo, no cambia las agrupaciones.

## Inicializadores

### <a id="init(_:)" href="#init(_:)">`init(_:)`</a>

```swift
init(_ settings: EncodingSettings)
```

La clave de los ajustes indicados.

## Propiedades

### <a id="codec" href="#codec">`codec`</a>

```swift
let codec: VideoCodec
```

El códec.

### <a id="profile" href="#profile">`profile`</a>

```swift
let profile: VideoProfile
```

El perfil.

### <a id="backend" href="#backend">`backend`</a>

```swift
let backend: EncodingBackend
```

Codificación por hardware o por software.

### <a id="gopsize" href="#gopsize">`gopSize`</a>

```swift
let gopSize: Int
```

La distancia máxima entre dos fotogramas clave.

### <a id="bframecount" href="#bframecount">`bFrameCount`</a>

```swift
let bFrameCount: Int?
```

Los fotogramas B; `nil` por hardware, donde no se configuran.

### <a id="ratecontrol" href="#ratecontrol">`rateControl`</a>

```swift
let rateControl: EncodingRateControlMode
```

El control de tasa que se usa realmente.

### <a id="twopass" href="#twopass">`twoPass`</a>

```swift
let twoPass: Bool
```

Verdadero para las codificaciones de dos pasadas.

## Métodos de tipo

### <a id="&lt;(lhs:rhs:)" href="#%3C(lhs:rhs:)">`<(lhs:rhs:)`</a>

```swift
static func < (lhs: CurveKey, rhs: CurveKey) -> Bool
```

Verdadero si la primera curva debe aparecer antes que la segunda: por códec, perfil, codificador, GOP, fotogramas B y control de tasa.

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
