---
title: "MediaLibraryItem"
kind: struct
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Models/MediaLibraryItem.swift#L16-L69"
---

Un archivo de la Biblioteca: el vídeo (o el audio) original del que parten todos los experimentos.

```swift
struct MediaLibraryItem: Identifiable, Codable
```

## Descripción general

Se añade con «Aggiungi file…» (Añadir archivo…), con ⌘O o arrastrándolo desde el Finder. Al añadirlo, CodecLab lee con FFprobe sus características principales (si tiene vídeo y audio, resolución, velocidad de fotogramas, duración), así las secciones pueden proponer solo los archivos adecuados y limitar los fragmentos a la duración del archivo sin volver a abrirlo cada vez.

El archivo no se copia: se encuentra mediante un marcador ([`Bookmark`](/CodecLab/es/bookmark/)), aunque entretanto se haya movido o cambiado de nombre.

## Inicializadores

### <a id="init(url:document:)" href="#init(url:document:)">`init(url:document:)`</a>

```swift
init(
    url: URL,
    document: FFprobeDocument
) throws
```

Crea el elemento para un archivo recién importado.

#### Parámetros

- `url`

  El archivo que se va a importar.

- `document`

  La información leída por FFprobe.

#### Errores

Un error si no es posible crear el marcador del archivo.

## Propiedades

### <a id="id" href="#id">`id`</a>

```swift
let id: UUID
```

El identificador del elemento, al que hacen referencia los experimentos.

### <a id="name" href="#name">`name`</a>

```swift
let name: String
```

El nombre del archivo en el momento de la importación.

### <a id="dateadded" href="#dateadded">`dateAdded`</a>

```swift
let dateAdded: Date
```

La fecha de importación.

### <a id="bookmarkdata" href="#bookmarkdata">`bookmarkData`</a>

```swift
var bookmarkData: Data
```

El marcador del archivo.

### <a id="hasvideo" href="#hasvideo">`hasVideo`</a>

```swift
let hasVideo: Bool
```

Verdadero si el archivo tiene una pista de vídeo (las carátulas de los archivos de audio no cuentan).

Experimentos de vídeo propone solo los archivos con vídeo.

### <a id="hasaudio" href="#hasaudio">`hasAudio`</a>

```swift
let hasAudio: Bool
```

Verdadero si el archivo tiene al menos una pista de audio.

Experimentos de audio propone solo los archivos con audio.

### <a id="frametypescan" href="#frametypescan">`frameTypeScan`</a>

```swift
var frameTypeScan: SourceAnalysisResult?
```

El último examen de los fotogramas I/P/B, si se ha realizado.

### <a id="complexitymeasurement" href="#complexitymeasurement">`complexityMeasurement`</a>

```swift
var complexityMeasurement: ComplexityMeasurement?
```

La última medida de la dificultad de compresión, si se ha realizado.

Falta en los archivos añadidos antes de que se registrara: se obtiene desde la Biblioteca.

### <a id="video" href="#video">`video`</a>

```swift
var video: VideoSummary?
```

Las características de la pista de vídeo; `nil` para los archivos solo de audio.

Si faltan, se completan volviendo a seleccionar el archivo en la Biblioteca.

### <a id="durationseconds" href="#durationseconds">`durationSeconds`</a>

```swift
var durationSeconds: Double?
```

La duración del archivo, en segundos: limita el fragmento en los experimentos.

Falta en los archivos añadidos antes de que se registrara: se completa volviendo a seleccionar el archivo en la Biblioteca.

## Propiedades de tipo

### <a id="allowedcontenttypes" href="#allowedcontenttypes">`allowedContentTypes`</a>

```swift
static let allowedContentTypes: [UTType]
```

Los tipos de archivo que se pueden añadir a la Biblioteca: vídeo y audio reconocidos por macOS, más los formatos usados en las pruebas de codificación que macOS no conoce (Y4M, MKV, flujos sin procesar…). Las imágenes, los PDF, el texto y similares no se pueden elegir ni arrastrar.

## Métodos de tipo

### <a id="issupportedfile(_:)" href="#issupportedfile(_:)">`isSupportedFile(_:)`</a>

```swift
static func isSupportedFile(_ url: URL) -> Bool
```

Verdadero si el archivo es de un tipo que se puede añadir a la Biblioteca (por la extensión).

#### Parámetros

- `url`

  El archivo.

## Véase también

### Archivos de la Biblioteca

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

- `enum` [`StreamBitrateClassificationMethod`](/CodecLab/es/streambitrateclassificationmethod/)

  Cómo se ha determinado el tipo de bitrate: por los tamaños de las tramas (preciso, solo para el audio MPEG) o estimándolo por la variabilidad del bitrate (para todos los demás códecs).
