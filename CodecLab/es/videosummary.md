---
title: "VideoSummary"
kind: struct
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Models/MediaLibraryItem.swift#L76-L105"
---

Las características del vídeo original que se necesitan a menudo: resolución, velocidad de fotogramas, bitrate y si está comprimido o no.

```swift
struct VideoSummary: Codable, Equatable
```

## Descripción general

Se leen una sola vez, al añadir el archivo a la Biblioteca, y sirven, por ejemplo, para proponer el GOP recomendado o para decir en el informe si el original ya está comprimido.

## Inicializadores

### <a id="init(document:)" href="#init(document:)">`init(document:)`</a>

```swift
init?(document: FFprobeDocument)
```

Obtiene las características de la pista de vídeo del documento.

#### Parámetros

- `document`

  La información leída por FFprobe.

#### Devuelve

`nil` si el archivo no tiene vídeo o si no se conocen su resolución y su velocidad de fotogramas.

## Propiedades

### <a id="width" href="#width">`width`</a>

```swift
let width: Int
```

La anchura, en píxeles.

### <a id="height" href="#height">`height`</a>

```swift
let height: Int
```

La altura, en píxeles.

### <a id="framespersecond" href="#framespersecond">`framesPerSecond`</a>

```swift
let framesPerSecond: Double
```

La velocidad de fotogramas.

### <a id="bitratebitspersecond" href="#bitratebitspersecond">`bitrateBitsPerSecond`</a>

```swift
let bitrateBitsPerSecond: Int64?
```

El bitrate de la pista de vídeo (o, si no se conoce, del archivo entero), en bits por segundo.

### <a id="isuncompressed" href="#isuncompressed">`isUncompressed`</a>

```swift
let isUncompressed: Bool
```

Verdadero si el vídeo está sin comprimir, como en los archivos .y4m.

## Véase también

### Archivos de la Biblioteca

- `struct` [`MediaLibraryItem`](/CodecLab/es/medialibraryitem/)

  Un archivo de la Biblioteca: el vídeo (o el audio) original del que parten todos los experimentos.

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

- `struct` [`StreamBitrateAnalysis`](/CodecLab/es/streambitrateanalysis/)

  El análisis del bitrate de una pista, en los primeros 60 segundos del archivo: constante o variable, con el método usado y los valores medidos.

- `enum` [`StreamBitrateMode`](/CodecLab/es/streambitratemode/)

  Si una pista tiene un bitrate constante (CBR) o variable (VBR), o si no ha sido posible determinarlo.

- `enum` [`StreamBitrateClassificationMethod`](/CodecLab/es/streambitrateclassificationmethod/)

  Cómo se ha determinado el tipo de bitrate: por los tamaños de las tramas (preciso, solo para el audio MPEG) o estimándolo por la variabilidad del bitrate (para todos los demás códecs).
