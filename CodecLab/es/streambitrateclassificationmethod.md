---
title: "StreamBitrateClassificationMethod"
description: "Cómo se ha determinado el tipo de bitrate: por los tamaños de las tramas (preciso, solo para audio MPEG) o estimándolo por la variabilidad del bitrate."
kind: enum
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Models/FFprobeModels.swift#L255-L260"
---

Cómo se ha determinado el tipo de bitrate: por los tamaños de las tramas (preciso, solo para el audio MPEG) o estimándolo por la variabilidad del bitrate (para todos los demás códecs).

```swift
enum StreamBitrateClassificationMethod: Sendable, Equatable
```

## Casos

### <a id="direct" href="#direct">`direct`</a>

```swift
case direct
```

Por los tamaños de las tramas (solo MPEG Audio).

### <a id="estimated" href="#estimated">`estimated`</a>

```swift
case estimated
```

Por la variabilidad del tamaño de los paquetes.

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

- `struct` [`StreamBitrateAnalysis`](/CodecLab/es/streambitrateanalysis/)

  El análisis del bitrate de una pista, en los primeros 60 segundos del archivo: constante o variable, con el método usado y los valores medidos.

- `enum` [`StreamBitrateMode`](/CodecLab/es/streambitratemode/)

  Si una pista tiene un bitrate constante (CBR) o variable (VBR), o si no ha sido posible determinarlo.
