---
title: "MediaToolStatus"
description: "El resultado de la verificación de las herramientas: versiones de FFmpeg y FFprobe, codificadores por hardware, libvmaf y AAC de Apple disponibles."
kind: struct
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Services/MediaTools.swift#L34-L54"
---

El resultado de la verificación de las herramientas, mostrado en la sección Sistema: las versiones de FFmpeg y FFprobe, la disponibilidad de los codificadores por hardware, de libvmaf y del AAC de Apple, con información sobre cada uno.

```swift
struct MediaToolStatus: Sendable
```

## Propiedades

### <a id="ffmpegversion" href="#ffmpegversion">`ffmpegVersion`</a>

```swift
let ffmpegVersion: String
```

La primera línea de `ffmpeg -version`.

### <a id="ffprobeversion" href="#ffprobeversion">`ffprobeVersion`</a>

```swift
let ffprobeVersion: String
```

La primera línea de `ffprobe -version`.

### <a id="ish264hardwareencoderavailable" href="#ish264hardwareencoderavailable">`isH264HardwareEncoderAvailable`</a>

```swift
let isH264HardwareEncoderAvailable: Bool
```

Verdadero si VideoToolbox codifica en H.264 en este Mac.

### <a id="ishevchardwareencoderavailable" href="#ishevchardwareencoderavailable">`isHEVCHardwareEncoderAvailable`</a>

```swift
let isHEVCHardwareEncoderAvailable: Bool
```

Verdadero si VideoToolbox codifica en HEVC en este Mac.

### <a id="islibvmafavailable" href="#islibvmafavailable">`isLibVMAFAvailable`</a>

```swift
let isLibVMAFAvailable: Bool
```

Verdadero si FFmpeg incluye libvmaf, necesaria para el análisis de calidad.

### <a id="isappleaacavailable" href="#isappleaacavailable">`isAppleAACAvailable`</a>

```swift
let isAppleAACAvailable: Bool
```

Verdadero si FFmpeg incluye el codificador AAC de AudioToolbox (`aac_at`).

### <a id="h264encoderdetail" href="#h264encoderdetail">`h264EncoderDetail`</a>

```swift
var h264EncoderDetail: String? = nil
```

La información mostrada bajo cada entrada en Sistema, como la versión para FFmpeg: nombre y descripción del codificador según FFmpeg, versión de libvmaf y modelo usado.

### <a id="hevcencoderdetail" href="#hevcencoderdetail">`hevcEncoderDetail`</a>

```swift
var hevcEncoderDetail: String? = nil
```

### <a id="libvmafdetail" href="#libvmafdetail">`libVMAFDetail`</a>

```swift
var libVMAFDetail: String? = nil
```

### <a id="appleaacdetail" href="#appleaacdetail">`appleAACDetail`</a>

```swift
var appleAACDetail: String? = nil
```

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

- `struct` [`FFprobeService`](/CodecLab/es/ffprobeservice/)

  La lectura de la información de un archivo con FFprobe: pistas, contenedor, paquetes y tipos de fotograma.

- `struct` [`MediaToolService`](/CodecLab/es/mediatoolservice/)

  La verificación, al iniciar, de que el Mac tiene todo lo que CodecLab necesita.

- `enum` [`MediaToolPaths`](/CodecLab/es/mediatoolpaths/)

  Dónde busca CodecLab FFmpeg y FFprobe: en la carpeta en la que los instala Homebrew en los Mac con chip de Apple, `/opt/homebrew/bin`.

- `struct` [`AppError`](/CodecLab/es/apperror/)

  Un error con un mensaje ya listo para mostrarlo al usuario, en italiano y sin detalles técnicos superfluos.

- `protocol` [`MediaServices`](/CodecLab/es/mediaservices/)

  Las operaciones que ejecutan FFmpeg o FFprobe, usadas por [`AppViewModel`](/CodecLab/es/appviewmodel/) y [`JobFactory`](/CodecLab/es/jobfactory/).

- `struct` [`FFmpegServices`](/CodecLab/es/ffmpegservices/)

  Los servicios reales, que ejecutan FFmpeg y FFprobe.
