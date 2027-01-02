---
title: "Bookmark"
kind: enum
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Models/MediaLibraryItem.swift#L134-L169"
---

La creación y la resolución de los marcadores: referencias a un archivo que macOS sabe encontrar aunque el archivo se mueva o cambie de nombre.

```swift
enum Bookmark
```

## Descripción general

CodecLab no copia los vídeos, que pueden ser muy grandes: recuerda su ubicación con un marcador. Cuando macOS señala un marcador como obsoleto, se vuelve a generar y se guarda de nuevo. La app no usa el sandbox, así que bastan los marcadores normales.

## Métodos de tipo

### <a id="create(for:)" href="#create(for:)">`create(for:)`</a>

```swift
static func create(for url: URL) throws -> Data
```

Crea el marcador de un archivo.

#### Parámetros

- `url`

  El archivo.

#### Devuelve

Los datos del marcador, para guardarlos.

#### Errores

Un error si el archivo no existe o no es accesible.

### <a id="resolve(_:filename:quietly:)" href="#resolve(_:filename:quietly:)">`resolve(_:fileName:quietly:)`</a>

```swift
static func resolve(
    _ data: inout Data,
    fileName: String,
    quietly: Bool = false
) throws -> URL
```

Resuelve un marcador y comprueba que el archivo exista.

#### Parámetros

- `data`

  El marcador. Si está obsoleto se sustituye por uno nuevo, que quien llama debe guardar.

- `fileName`

  El nombre del archivo, usado en el mensaje de error.

- `quietly`

  Verdadero para las comprobaciones rutinarias (por ejemplo, al volver a la app): no monta discos de red o externos y no muestra ventanas. Un archivo en un disco no montado figura como no accesible hasta que el usuario lo abre de verdad.

#### Devuelve

La ubicación actual del archivo.

#### Errores

[`fileNotReachable(name:)`](/CodecLab/es/medialibraryerror/#filenotreachable%28name:%29) si el archivo no es accesible.

## Véase también

### Archivos de la Biblioteca

- `struct` [`MediaLibraryItem`](/CodecLab/es/medialibraryitem/)

  Un archivo de la Biblioteca: el vídeo (o el audio) original del que parten todos los experimentos.

- `struct` [`VideoSummary`](/CodecLab/es/videosummary/)

  Las características del vídeo original que se necesitan a menudo: resolución, velocidad de fotogramas, bitrate y si está comprimido o no.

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
