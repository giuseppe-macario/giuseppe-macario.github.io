---
title: "MediaToolPaths"
kind: enum
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Services/MediaTools.swift#L22-L27"
---

Dónde busca CodecLab FFmpeg y FFprobe: en la carpeta en la que los instala Homebrew en los Mac con chip de Apple, `/opt/homebrew/bin`.

```swift
nonisolated enum MediaToolPaths
```

## Propiedades de tipo

### <a id="ffmpeg" href="#ffmpeg">`ffmpeg`</a>

```swift
static let ffmpeg = URL(fileURLWithPath: "/opt/homebrew/bin/ffmpeg")
```

La ruta de `ffmpeg`.

### <a id="ffprobe" href="#ffprobe">`ffprobe`</a>

```swift
static let ffprobe = URL(fileURLWithPath: "/opt/homebrew/bin/ffprobe")
```

La ruta de `ffprobe`.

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

- `struct` [`MediaToolStatus`](/CodecLab/es/mediatoolstatus/)

  El resultado de la verificación de las herramientas, mostrado en la sección Sistema: las versiones de FFmpeg y FFprobe, la disponibilidad de los codificadores por hardware, de libvmaf y del AAC de Apple, con información sobre cada uno.

- `struct` [`AppError`](/CodecLab/es/apperror/)

  Un error con un mensaje ya listo para mostrarlo al usuario, en italiano y sin detalles técnicos superfluos.

- `protocol` [`MediaServices`](/CodecLab/es/mediaservices/)

  Las operaciones que ejecutan FFmpeg o FFprobe, usadas por [`AppViewModel`](/CodecLab/es/appviewmodel/) y [`JobFactory`](/CodecLab/es/jobfactory/).

- `struct` [`FFmpegServices`](/CodecLab/es/ffmpegservices/)

  Los servicios reales, que ejecutan FFmpeg y FFprobe.
