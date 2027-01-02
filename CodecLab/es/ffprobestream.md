---
title: "FFprobeStream"
kind: struct
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Models/FFprobeModels.swift#L88-L239"
---

Una pista del archivo (vídeo, audio u otra), tal como la describe FFprobe.

```swift
struct FFprobeStream: Decodable, Sendable
```

## Descripción general

Muchos campos existen solo para un tipo de pista: por ejemplo, la resolución para el vídeo, la frecuencia de muestreo para el audio. La Biblioteca los muestra en el detalle del archivo, y el informe obtiene de ellos la descripción del original.

## Propiedades

### <a id="index" href="#index">`index`</a>

```swift
let index: Int?
```

La posición de la pista en el contenedor.

### <a id="codecname" href="#codecname">`codecName`</a>

```swift
let codecName: String?
```

El nombre breve del códec, por ejemplo "h264", "aac" o "rawvideo".

### <a id="codeclongname" href="#codeclongname">`codecLongName`</a>

```swift
let codecLongName: String?
```

El nombre descriptivo del códec.

### <a id="profile" href="#profile">`profile`</a>

```swift
let profile: String?
```

El perfil del códec, por ejemplo "High" o "Main 10".

### <a id="codectype" href="#codectype">`codecType`</a>

```swift
let codecType: String?
```

El tipo de pista: "video", "audio", "subtitle", "data"…

### <a id="width" href="#width">`width`</a>

```swift
let width: Int?
```

La anchura del vídeo, en píxeles.

### <a id="height" href="#height">`height`</a>

```swift
let height: Int?
```

La altura del vídeo, en píxeles.

### <a id="pixelformat" href="#pixelformat">`pixelFormat`</a>

```swift
let pixelFormat: String?
```

El formato de píxeles, por ejemplo "yuv420p" o "yuv420p10le".

### <a id="framerateaverage" href="#framerateaverage">`frameRateAverage`</a>

```swift
let frameRateAverage: String?
```

La velocidad de fotogramas media, como fracción (por ejemplo "30000/1001").

### <a id="frameratereal" href="#frameratereal">`frameRateReal`</a>

```swift
let frameRateReal: String?
```

La velocidad de fotogramas base, como fracción: se usa si no se conoce la media.

### <a id="sampleformat" href="#sampleformat">`sampleFormat`</a>

```swift
let sampleFormat: String?
```

El formato de las muestras de audio, por ejemplo "fltp".

### <a id="samplerate" href="#samplerate">`sampleRate`</a>

```swift
let sampleRate: String?
```

La frecuencia de muestreo, en Hz.

### <a id="channels" href="#channels">`channels`</a>

```swift
let channels: Int?
```

El número de canales de audio.

### <a id="channellayout" href="#channellayout">`channelLayout`</a>

```swift
let channelLayout: String?
```

La disposición de los canales, por ejemplo "stereo".

### <a id="bitsperrawsample" href="#bitsperrawsample">`bitsPerRawSample`</a>

```swift
let bitsPerRawSample: String?
```

La profundidad en bits de las muestras, si se declara.

### <a id="bitrate" href="#bitrate">`bitRate`</a>

```swift
let bitRate: String?
```

El bitrate de la pista, en bits por segundo.

### <a id="framecount" href="#framecount">`frameCount`</a>

```swift
let frameCount: String?
```

El número de fotogramas declarado por el contenedor.

### <a id="tags" href="#tags">`tags`</a>

```swift
let tags: [String: String]?
```

Los metadatos de la pista (idioma, nombre del codificador…).

### <a id="disposition" href="#disposition">`disposition`</a>

```swift
let disposition: [String: Int]?
```

Las propiedades de la pista, por ejemplo "attached_pic" para las carátulas.

### <a id="bitratebitspersecond" href="#bitratebitspersecond">`bitRateBitsPerSecond`</a>

```swift
var bitRateBitsPerSecond: Int64? { get }
```

El bitrate de la pista, en bits por segundo.

### <a id="isattachedpicture" href="#isattachedpicture">`isAttachedPicture`</a>

```swift
var isAttachedPicture: Bool { get }
```

La carátula de un archivo de audio (MP3, M4A…) aparece como pista de vídeo de un solo fotograma.

### <a id="isuncompressedvideo" href="#isuncompressedvideo">`isUncompressedVideo`</a>

```swift
var isUncompressedVideo: Bool { get }
```

Vídeo sin comprimir (por ejemplo, los archivos .y4m): cada fotograma se guarda entero, todos tienen el mismo tamaño y son independientes (de tipo I).

### <a id="isuncompressed" href="#isuncompressed">`isUncompressed`</a>

```swift
var isUncompressed: Bool { get }
```

Pista sin comprimir (vídeo como el anterior, o audio PCM): el bitrate es constante por definición.

### <a id="sampleratehz" href="#sampleratehz">`sampleRateHz`</a>

```swift
var sampleRateHz: Int? { get }
```

La frecuencia de muestreo, en Hz.

### <a id="pixelformatbitdepth" href="#pixelformatbitdepth">`pixelFormatBitDepth`</a>

```swift
var pixelFormatBitDepth: Int? { get }
```

La profundidad en bits del vídeo, a partir del campo explícito o, en su ausencia, del formato de píxeles.

Devuelve `nil` para los formatos que no sabe reconocer.

### <a id="framerate" href="#framerate">`frameRate`</a>

```swift
var frameRate: Double? { get }
```

La velocidad de fotogramas: la media o, si no se conoce, la base.

### <a id="codecdisplayname" href="#codecdisplayname">`codecDisplayName`</a>

```swift
var codecDisplayName: String { get }
```

El nombre del códec mostrado al usuario, con las mayúsculas correctas: FFprobe lo escribe en minúsculas ("h264", "vp9"), aquí se convierte en "H.264 / AVC", "VP9". Se usa en la Biblioteca y en el informe.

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

- `struct` [`FFprobeFormat`](/CodecLab/es/ffprobeformat/)

  La información del contenedor del archivo (MP4, MOV, MKV…): formato, duración, tamaño y bitrate total.

- `struct` [`StreamBitrateAnalysis`](/CodecLab/es/streambitrateanalysis/)

  El análisis del bitrate de una pista, en los primeros 60 segundos del archivo: constante o variable, con el método usado y los valores medidos.

- `enum` [`StreamBitrateMode`](/CodecLab/es/streambitratemode/)

  Si una pista tiene un bitrate constante (CBR) o variable (VBR), o si no ha sido posible determinarlo.

- `enum` [`StreamBitrateClassificationMethod`](/CodecLab/es/streambitrateclassificationmethod/)

  Cómo se ha determinado el tipo de bitrate: por los tamaños de las tramas (preciso, solo para el audio MPEG) o estimándolo por la variabilidad del bitrate (para todos los demás códecs).
