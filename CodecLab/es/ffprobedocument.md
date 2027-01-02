---
title: "FFprobeDocument"
kind: struct
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Models/FFprobeModels.swift#L11-L47"
---

La información de un archivo leída por FFprobe: las pistas que contiene y el contenedor.

```swift
struct FFprobeDocument: Decodable, Sendable
```

## Descripción general

Es lo que CodecLab sabe de un archivo recién añadido a la Biblioteca: si tiene vídeo y audio, con qué códecs, resolución, velocidad de fotogramas, duración y bitrate. Sirve también para decidir si el archivo se puede usar: las imágenes y los archivos no multimedia se rechazan (véase [`isUsableMedia`](/CodecLab/es/ffprobedocument/#isusablemedia)).

## Inicializadores

### <a id="init(from:)" href="#init(from:)">`init(from:)`</a>

```swift
init(from decoder: Decoder) throws
```

## Propiedades

### <a id="streams" href="#streams">`streams`</a>

```swift
let streams: [FFprobeStream]
```

Las pistas del archivo, en el orden del contenedor.

### <a id="format" href="#format">`format`</a>

```swift
let format: FFprobeFormat?
```

La información del contenedor.

### <a id="videostream" href="#videostream">`videoStream`</a>

```swift
var videoStream: FFprobeStream? { get }
```

La primera pista de vídeo real, la que usan la codificación y el análisis (las carátulas no cuentan).

### <a id="hasaudio" href="#hasaudio">`hasAudio`</a>

```swift
var hasAudio: Bool { get }
```

Verdadero si el archivo contiene al menos una pista de audio.

### <a id="isusablemedia" href="#isusablemedia">`isUsableMedia`</a>

```swift
var isUsableMedia: Bool { get }
```

Verdadero si el archivo es un vídeo o un audio que CodecLab puede usar.

FFprobe lee también las imágenes (PNG, JPEG… como vídeos de un fotograma) e incluso los archivos de texto o desconocidos (con el formato "tty"): estos no van en la Biblioteca.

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

- `struct` [`FFprobeStream`](/CodecLab/es/ffprobestream/)

  Una pista del archivo (vídeo, audio u otra), tal como la describe FFprobe.

- `struct` [`FFprobeFormat`](/CodecLab/es/ffprobeformat/)

  La información del contenedor del archivo (MP4, MOV, MKV…): formato, duración, tamaño y bitrate total.

- `struct` [`StreamBitrateAnalysis`](/CodecLab/es/streambitrateanalysis/)

  El análisis del bitrate de una pista, en los primeros 60 segundos del archivo: constante o variable, con el método usado y los valores medidos.

- `enum` [`StreamBitrateMode`](/CodecLab/es/streambitratemode/)

  Si una pista tiene un bitrate constante (CBR) o variable (VBR), o si no ha sido posible determinarlo.

- `enum` [`StreamBitrateClassificationMethod`](/CodecLab/es/streambitrateclassificationmethod/)

  Cómo se ha determinado el tipo de bitrate: por los tamaños de las tramas (preciso, solo para el audio MPEG) o estimándolo por la variabilidad del bitrate (para todos los demás códecs).
