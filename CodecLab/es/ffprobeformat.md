---
title: "FFprobeFormat"
kind: struct
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Models/FFprobeModels.swift#L52-L81"
---

La información del contenedor del archivo (MP4, MOV, MKV…): formato, duración, tamaño y bitrate total.

```swift
struct FFprobeFormat: Decodable, Sendable
```

## Descripción general

FFprobe devuelve los números como texto: las propiedades calculadas los convierten en valores listos para usar.

## Propiedades

### <a id="formatname" href="#formatname">`formatName`</a>

```swift
let formatName: String?
```

Los nombres breves del formato, por ejemplo "mov,mp4,m4a,3gp,3g2,mj2".

### <a id="longname" href="#longname">`longName`</a>

```swift
let longName: String?
```

El nombre descriptivo del formato.

### <a id="duration" href="#duration">`duration`</a>

```swift
let duration: String?
```

La duración, en segundos.

### <a id="size" href="#size">`size`</a>

```swift
let size: String?
```

El tamaño del archivo, en bytes.

### <a id="bitrate" href="#bitrate">`bitRate`</a>

```swift
let bitRate: String?
```

El bitrate total, en bits por segundo.

### <a id="tags" href="#tags">`tags`</a>

```swift
let tags: [String: String]?
```

Los metadatos del contenedor (título, fecha, codificador…).

### <a id="durationseconds" href="#durationseconds">`durationSeconds`</a>

```swift
var durationSeconds: Double? { get }
```

La duración, en segundos.

### <a id="sizebytes" href="#sizebytes">`sizeBytes`</a>

```swift
var sizeBytes: Int64? { get }
```

El tamaño del archivo, en bytes.

### <a id="bitratebitspersecond" href="#bitratebitspersecond">`bitRateBitsPerSecond`</a>

```swift
var bitRateBitsPerSecond: Int64? { get }
```

El bitrate total, en bits por segundo.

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

- `struct` [`StreamBitrateAnalysis`](/CodecLab/es/streambitrateanalysis/)

  El análisis del bitrate de una pista, en los primeros 60 segundos del archivo: constante o variable, con el método usado y los valores medidos.

- `enum` [`StreamBitrateMode`](/CodecLab/es/streambitratemode/)

  Si una pista tiene un bitrate constante (CBR) o variable (VBR), o si no ha sido posible determinarlo.

- `enum` [`StreamBitrateClassificationMethod`](/CodecLab/es/streambitrateclassificationmethod/)

  Cómo se ha determinado el tipo de bitrate: por los tamaños de las tramas (preciso, solo para el audio MPEG) o estimándolo por la variabilidad del bitrate (para todos los demás códecs).
