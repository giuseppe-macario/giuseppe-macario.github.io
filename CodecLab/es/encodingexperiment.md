---
title: "EncodingExperiment"
kind: struct
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Models/EncodingExperiment.swift#L81-L127"
---

Un experimento de vídeo: un archivo original, los ajustes con los que codificarlo y, después de la codificación, el archivo producido con sus medidas.

```swift
struct EncodingExperiment: Identifiable, Codable
```

## Descripción general

Es la unidad de trabajo de Experimentos de vídeo: se crea por separado o en grupo con «Crea serie» (Crear serie), se codifica y después se analiza en Análisis de calidad. Los experimentos de una serie comparten el mismo [`seriesID`](/CodecLab/es/encodingexperiment/#seriesid) y el bitrate de la codificación de prueba de la que se obtuvo la escala.

Los archivos se encuentran mediante marcadores, así siguen siendo accesibles aunque se muevan o se cambien de nombre.

## Inicializadores

### <a id="init(source:settings:)" href="#init(source:settings:)">`init(source:settings:)`</a>

```swift
init(
    source: MediaLibraryItem,
    settings: EncodingSettings
)
```

Crea un experimento listo para la codificación.

#### Parámetros

- `source`

  El archivo original, tomado de la Biblioteca.

- `settings`

  Los ajustes de codificación.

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

El nombre del archivo original, mostrado aunque el archivo ya no sea accesible.

### <a id="sourcebookmarkdata" href="#sourcebookmarkdata">`sourceBookmarkData`</a>

```swift
var sourceBookmarkData: Data
```

El marcador del archivo original.

### <a id="createdat" href="#createdat">`createdAt`</a>

```swift
let createdAt: Date
```

La fecha de creación del experimento.

### <a id="settings" href="#settings">`settings`</a>

```swift
var settings: EncodingSettings
```

Los ajustes de codificación.

### <a id="status" href="#status">`status`</a>

```swift
var status: ExperimentStatus
```

El estado guardado del experimento.

### <a id="outputfilename" href="#outputfilename">`outputFileName`</a>

```swift
var outputFileName: String?
```

El nombre del archivo producido, presente después de una codificación lograda.

### <a id="outputbookmarkdata" href="#outputbookmarkdata">`outputBookmarkData`</a>

```swift
var outputBookmarkData: Data?
```

El marcador del archivo producido.

### <a id="outputinfo" href="#outputinfo">`outputInfo`</a>

```swift
var outputInfo: EncodingOutputInfo?
```

Las medidas del archivo producido.

### <a id="seriesid" href="#seriesid">`seriesID`</a>

```swift
var seriesID: UUID? = nil
```

El identificador común a todos los experimentos creados juntos por «Crea serie» (Crear serie); `nil` para los creados por separado.

### <a id="seriesreferencekbps" href="#seriesreferencekbps">`seriesReferenceKbps`</a>

```swift
var seriesReferenceKbps: Double? = nil
```

Para los experimentos de una serie, el bitrate de la codificación de prueba de la que se obtuvo la escala (véase [`ComplexityProbe`](/CodecLab/es/complexityprobe/)), en kb/s.

## Véase también

### Experimentos y ajustes de codificación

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

- `struct` [`AudioExperiment`](/CodecLab/es/audioexperiment/)

  Un experimento de audio: solo la pista de audio de un archivo, codificada en AAC a un bitrate determinado.

- `enum` [`AudioEncoder`](/CodecLab/es/audioencoder/)

  Los dos codificadores AAC que compara Experimentos de audio: el interno de FFmpeg y el de Apple (AudioToolbox), el mismo que usa macOS.

- `struct` [`AudioOutputInfo`](/CodecLab/es/audiooutputinfo/)

  Las medidas del archivo .m4a producido por un experimento de audio: tamaño, bitrate efectivo, duración y tiempo de codificación.
