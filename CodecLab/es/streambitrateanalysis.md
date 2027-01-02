---
title: "StreamBitrateAnalysis"
kind: struct
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Models/FFprobeModels.swift#L267-L284"
---

El análisis del bitrate de una pista, en los primeros 60 segundos del archivo: constante o variable, con el método usado y los valores medidos.

```swift
struct StreamBitrateAnalysis: Sendable
```

## Descripción general

Lo muestra la Biblioteca en el detalle del archivo. Saber si el original es de bitrate constante o variable ayuda a interpretar las comparaciones.

## Propiedades

### <a id="streamindex" href="#streamindex">`streamIndex`</a>

```swift
let streamIndex: Int
```

La posición de la pista en el contenedor.

### <a id="mode" href="#mode">`mode`</a>

```swift
let mode: StreamBitrateMode
```

Constante, variable o indeterminado.

### <a id="classificationmethod" href="#classificationmethod">`classificationMethod`</a>

```swift
let classificationMethod: StreamBitrateClassificationMethod
```

Cómo se ha obtenido la clasificación.

### <a id="averagebitratebitspersecond" href="#averagebitratebitspersecond">`averageBitRateBitsPerSecond`</a>

```swift
let averageBitRateBitsPerSecond: Int64?
```

El bitrate medio medido, en bits por segundo.

### <a id="sampleddurationseconds" href="#sampleddurationseconds">`sampledDurationSeconds`</a>

```swift
let sampledDurationSeconds: Double
```

La duración analizada, en segundos.

### <a id="coefficientofvariation" href="#coefficientofvariation">`coefficientOfVariation`</a>

```swift
let coefficientOfVariation: Double?
```

La variabilidad del bitrate entre las ventanas de 5 segundos (desviación estándar / media).

### <a id="analyzedwindowcount" href="#analyzedwindowcount">`analyzedWindowCount`</a>

```swift
let analyzedWindowCount: Int
```

El número de ventanas de 5 segundos analizadas.

### <a id="analyzedframecount" href="#analyzedframecount">`analyzedFrameCount`</a>

```swift
let analyzedFrameCount: Int
```

El número de tramas MPEG Audio leídas (0 para los demás códecs).

## Véase también

### Archivos de la Biblioteca

- `struct` [`MediaLibraryItem`](/CodecLab/es/medialibraryitem/)

  Un archivo de la Biblioteca: el vídeo (o el audio) original del que parten todos los experimentos.

- `struct` [`VideoSummary`](/CodecLab/es/videosummary/)

  Las características del vídeo original que se necesitan a menudo: resolución, velocidad de fotogramas, bitrate y si está comprimido o no.

- `enum` [`Bookmark`](/CodecLab/es/bookmark/)

  La creación y la resolución de los marcadores: referencias a un archivo que macOS sabe encontrar aunque el archivo se mueva o cambie de nombre.

- `enum` [`MediaLibraryError`](/CodecLab/es/medialibraryerror/)

  Los errores relativos a los archivos de la Biblioteca y de los experimentos, con un mensaje comprensible: por ejemplo, un archivo original movido a un disco no conectado.

- `enum` [`FileIdentity`](/CodecLab/es/fileidentity/)

  La comparación entre dos archivos: dice si dos ubicaciones indican el mismo archivo en el disco.

- `struct` [`FFprobeDocument`](/CodecLab/es/ffprobedocument/)

  La información de un archivo leída por FFprobe: las pistas que contiene y el contenedor.

- `struct` [`FFprobeStream`](/CodecLab/es/ffprobestream/)

  Una pista del archivo (vídeo, audio u otra), tal como la describe FFprobe.

- `struct` [`FFprobeFormat`](/CodecLab/es/ffprobeformat/)

  La información del contenedor del archivo (MP4, MOV, MKV…): formato, duración, tamaño y bitrate total.

- `enum` [`StreamBitrateMode`](/CodecLab/es/streambitratemode/)

  Si una pista tiene un bitrate constante (CBR) o variable (VBR), o si no ha sido posible determinarlo.

- `enum` [`StreamBitrateClassificationMethod`](/CodecLab/es/streambitrateclassificationmethod/)

  Cómo se ha determinado el tipo de bitrate: por los tamaños de las tramas (preciso, solo para el audio MPEG) o estimándolo por la variabilidad del bitrate (para todos los demás códecs).
