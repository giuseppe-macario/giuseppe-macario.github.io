---
title: "MediaLibraryError"
description: "Los errores de los archivos de la Biblioteca y de los experimentos, con un mensaje claro: por ejemplo, un original movido a un disco no conectado."
kind: enum
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Models/MediaLibraryItem.swift#L109-L124"
---

Los errores relativos a los archivos de la Biblioteca y de los experimentos, con un mensaje comprensible: por ejemplo, un archivo original movido a un disco no conectado.

```swift
enum MediaLibraryError: LocalizedError
```

## Casos

### <a id="filenotreachable(name:)" href="#filenotreachable(name:)">`fileNotReachable(name:)`</a>

```swift
case fileNotReachable(name: String)
```

El archivo ya no se encuentra: eliminado, movido a un disco desconectado o no accesible.

### <a id="itemnotfound" href="#itemnotfound">`itemNotFound`</a>

```swift
case itemNotFound
```

El elemento se ha quitado de la Biblioteca.

## Propiedades

### <a id="errordescription" href="#errordescription">`errorDescription`</a>

```swift
var errorDescription: String? { get }
```

El mensaje mostrado al usuario.

## Véase también

### Archivos de la Biblioteca

- `struct` [`MediaLibraryItem`](/CodecLab/es/medialibraryitem/)

  Un archivo de la Biblioteca: el vídeo (o el audio) original del que parten todos los experimentos.

- `struct` [`VideoSummary`](/CodecLab/es/videosummary/)

  Las características del vídeo original que se necesitan a menudo: resolución, velocidad de fotogramas, bitrate y si está comprimido o no.

- `enum` [`Bookmark`](/CodecLab/es/bookmark/)

  La creación y la resolución de los marcadores: referencias a un archivo que macOS sabe encontrar aunque el archivo se mueva o cambie de nombre.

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
