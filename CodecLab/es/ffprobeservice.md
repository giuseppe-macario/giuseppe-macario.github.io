---
title: "FFprobeService"
kind: struct
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Services/FFprobeService.swift#L12-L180"
---

La lectura de la información de un archivo con FFprobe: pistas, contenedor, paquetes y tipos de fotograma.

```swift
struct FFprobeService: Sendable
```

## Descripción general

Se usa cada vez que CodecLab debe saber algo de un archivo: cuando se añade a la Biblioteca, cuando se mide un archivo codificado, cuando se examinan los fotogramas. El análisis CBR/VBR del bitrate está en una extensión, en el archivo BitrateAnalysis.swift.

## Métodos

### <a id="probe(_:)" href="#probe(_:)">`probe(_:)`</a>

```swift
func probe(_ mediaURL: URL) async throws -> FFprobeDocument
```

Lee el formato y las pistas de un archivo.

#### Parámetros

- `mediaURL`

  El archivo que se va a examinar.

#### Devuelve

La información devuelta por FFprobe.

#### Errores

Un error si FFprobe no consigue leer el archivo.

### <a id="countvideoframes(_:processcontrol:)" href="#countvideoframes(_:processcontrol:)">`countVideoFrames(_:processControl:)`</a>

```swift
func countVideoFrames(
    _ mediaURL: URL,
    processControl: FFmpegProcessControl? = nil
) async throws -> Int?
```

Cuenta los fotogramas de la primera pista de vídeo decodificándolos todos: lento, pero exacto.

#### Parámetros

- `mediaURL`

  El archivo que se va a examinar.

- `processControl`

  El control del trabajo, para pausar y cancelar; `nil` fuera de la cola.

#### Devuelve

El número de fotogramas, o `nil` si FFprobe no lo devuelve.

#### Errores

Un error si FFprobe no consigue leer el archivo.

### <a id="frametypesummary(_:processcontrol:)" href="#frametypesummary(_:processcontrol:)">`frameTypeSummary(_:processControl:)`</a>

```swift
func frameTypeSummary(
    _ mediaURL: URL,
    processControl: FFmpegProcessControl? = nil
) async throws -> VideoFrameTypeSummary
```

Cuenta los fotogramas I, P y B de la primera pista de vídeo.

#### Parámetros

- `mediaURL`

  El archivo que se va a examinar.

- `processControl`

  El control del trabajo, para pausar y cancelar; `nil` fuera de la cola.

#### Devuelve

Cuántos fotogramas hay de cada tipo.

#### Errores

Un error si FFprobe no consigue leer el archivo.

### <a id="frametypes(_:processcontrol:)" href="#frametypes(_:processcontrol:)">`frameTypes(_:processControl:)`</a>

```swift
func frameTypes(
    _ mediaURL: URL,
    processControl: FFmpegProcessControl? = nil
) async throws -> [String]
```

El tipo de cada fotograma de la primera pista de vídeo, en el orden de visualización.

Requiere decodificar el vídeo: es lento con los archivos largos.

#### Parámetros

- `mediaURL`

  El archivo que se va a examinar.

- `processControl`

  El control del trabajo, para pausar y cancelar; `nil` fuera de la cola.

#### Devuelve

"I", "P" o "B" para cada fotograma; "?" para los tipos desconocidos.

#### Errores

Un error si FFprobe no consigue leer el archivo.

### <a id="framesizes(_:processcontrol:)" href="#framesizes(_:processcontrol:)">`frameSizes(_:processControl:)`</a>

```swift
func frameSizes(
    _ mediaURL: URL,
    processControl: FFmpegProcessControl? = nil
) async throws -> [Int]
```

El tamaño de cada fotograma de la primera pista de vídeo, en el orden de visualización.

Lee solo los paquetes, sin decodificar el vídeo: es rápido también con los archivos largos y funciona con cualquier codificador, incluido VideoToolbox.

#### Parámetros

- `mediaURL`

  El archivo que se va a examinar.

- `processControl`

  El control del trabajo, para pausar y cancelar; `nil` fuera de la cola.

#### Devuelve

El tamaño de cada fotograma, en bytes.

#### Errores

Un error si FFprobe no consigue leer el archivo.

### <a id="analyzebitrate(_:streams:)" href="#analyzebitrate(_:streams:)">`analyzeBitrate(_:streams:)`</a>

```swift
func analyzeBitrate(
    _ mediaURL: URL,
    streams: [FFprobeStream]
) async throws -> [Int: StreamBitrateAnalysis]
```

Analiza el bitrate de los primeros 60 segundos de cada pista de audio y vídeo.

#### Parámetros

- `mediaURL`

  El archivo que se va a analizar.

- `streams`

  Las pistas del archivo, leídas por [`probe(_:)`](/CodecLab/es/ffprobeservice/#probe%28_:%29).

#### Devuelve

El análisis de cada pista de audio y vídeo, por índice de pista.

#### Errores

Un error si FFprobe no consigue leer los paquetes.

## Métodos de tipo

### <a id="sizesindisplayorder(_:)" href="#sizesindisplayorder(_:)">`sizesInDisplayOrder(_:)`</a>

```swift
static func sizesInDisplayOrder(_ packets: [(presentationTime: Double?, sizeBytes: Int)]) -> [Int]
```

Pone los tamaños de los paquetes en el orden de visualización.

Con los fotogramas B los paquetes se guardan en el orden de decodificación, distinto del de visualización: se ordenan por instante de presentación. Si a algún paquete le falta el instante, se deja el orden del archivo.

#### Parámetros

- `packets`

  Instante de presentación (en segundos) y tamaño de cada paquete, en el orden del archivo.

#### Devuelve

Los tamaños, en el orden de visualización.

### <a id="decodejson(_:from:)" href="#decodejson(_:from:)">`decodeJSON(_:from:)`</a>

```swift
static func decodeJSON<T: Decodable>(
    _ type: T.Type,
    from result: ProcessExecutionResult
) throws -> T
```

Decodifica la salida JSON de FFprobe.

#### Parámetros

- `type`

  El tipo que se va a decodificar.

- `result`

  La salida del proceso.

#### Devuelve

El valor decodificado.

#### Errores

[`AppError`](/CodecLab/es/apperror/) si el JSON no es válido.

### <a id="mpegaudiomode(codecname:framesizes:)" href="#mpegaudiomode(codecname:framesizes:)">`mpegAudioMode(codecName:frameSizes:)`</a>

```swift
static func mpegAudioMode(
    codecName: String,
    frameSizes: [Int64]
) -> StreamBitrateMode?
```

El modo del bitrate de una pista MP1, MP2 o MP3, a partir de los tamaños de sus tramas.

El tamaño de una trama MPEG Audio depende del bitrate, de la frecuencia de muestreo y de una unidad de relleno opcional (1 byte para Layer II y III, 4 para Layer I), que el codificador añade a algunas tramas para mantener exacto el bitrate. Por tanto, a bitrate constante, los tamaños difieren como máximo en esa unidad; si difieren más, el bitrate cambia.

#### Parámetros

- `codecName`

  El códec según FFprobe ("mp1", "mp2", "mp3"…).

- `frameSizes`

  Los tamaños de los paquetes, en bytes (un paquete por trama).

#### Devuelve

CBR o VBR; `nil` si el códec no es MPEG Audio o las tramas son demasiado pocas.

## Véase también

### Codificación y herramientas externas

- `struct` [`EncodingService`](/CodecLab/es/encodingservice/)

  La codificación de un vídeo con FFmpeg, según los ajustes de un experimento.

- `struct` [`AudioEncodingService`](/CodecLab/es/audioencodingservice/)

  La codificación de la pista de audio de un archivo en AAC, en un archivo .m4a: es el trabajo de Experimentos de audio.

- `struct` [`EncodingServiceOutput`](/CodecLab/es/encodingserviceoutput/)

  El resultado de una codificación de vídeo lograda: las medidas del archivo producido y, para las codificaciones por software, el QP de cada fotograma.

- `enum` [`FFmpegProcessRunner`](/CodecLab/es/ffmpegprocessrunner/)

  La ejecución de FFmpeg y FFprobe como procesos separados, con progreso, pausa y cancelación.

- `class` [`FFmpegProcessControl`](/CodecLab/es/ffmpegprocesscontrol/)

  El mando a distancia del proceso FFmpeg en ejecución: permite suspenderlo, reanudarlo y terminarlo.

- `struct` [`ProcessExecutionResult`](/CodecLab/es/processexecutionresult/)

  Lo que ha escrito un proceso terminado (salida y mensajes de error) y su código de salida.

- `struct` [`MediaToolService`](/CodecLab/es/mediatoolservice/)

  La verificación, al iniciar, de que el Mac tiene todo lo que CodecLab necesita.

- `struct` [`MediaToolStatus`](/CodecLab/es/mediatoolstatus/)

  El resultado de la verificación de las herramientas, mostrado en la sección Sistema: las versiones de FFmpeg y FFprobe, la disponibilidad de los codificadores por hardware, de libvmaf y del AAC de Apple, con información sobre cada uno.

- `enum` [`MediaToolPaths`](/CodecLab/es/mediatoolpaths/)

  Dónde busca CodecLab FFmpeg y FFprobe: en la carpeta en la que los instala Homebrew en los Mac con chip de Apple, `/opt/homebrew/bin`.

- `struct` [`AppError`](/CodecLab/es/apperror/)

  Un error con un mensaje ya listo para mostrarlo al usuario, en italiano y sin detalles técnicos superfluos.

- `protocol` [`MediaServices`](/CodecLab/es/mediaservices/)

  Las operaciones que ejecutan FFmpeg o FFprobe, usadas por [`AppViewModel`](/CodecLab/es/appviewmodel/) y [`JobFactory`](/CodecLab/es/jobfactory/).

- `struct` [`FFmpegServices`](/CodecLab/es/ffmpegservices/)

  Los servicios reales, que ejecutan FFmpeg y FFprobe.
