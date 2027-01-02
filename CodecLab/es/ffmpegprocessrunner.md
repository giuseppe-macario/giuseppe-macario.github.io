---
title: "FFmpegProcessRunner"
kind: enum
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Services/MediaTools.swift#L267-L415"
---

La ejecución de FFmpeg y FFprobe como procesos separados, con progreso, pausa y cancelación.

```swift
enum FFmpegProcessRunner
```

## Descripción general

Todos los trabajos de CodecLab pasan por aquí. El progreso se lee de las líneas que FFmpeg escribe con la opción `-progress`; la pausa suspende el proceso, y la cancelación lo termina.

## Métodos de tipo

### <a id="run(executableurl:arguments:durationseconds:processcontrol:onprogress:)" href="#run(executableurl:arguments:durationseconds:processcontrol:onprogress:)">`run(executableURL:arguments:durationSeconds:processControl:onProgress:)`</a>

```swift
static func run(
    executableURL: URL,
    arguments: [String],
    durationSeconds: Double? = nil,
    processControl: FFmpegProcessControl? = nil,
    onProgress: (@Sendable (Double) -> Void)? = nil
) async throws -> ProcessExecutionResult
```

Ejecuta un programa y recoge su salida, fuera del hilo principal.

stderr se escribe en un archivo temporal, porque una tubería llena bloquearía FFmpeg. Si se cancela la tarea, el proceso se termina.

#### Parámetros

- `executableURL`

  El programa que se va a ejecutar.

- `arguments`

  Los argumentos.

- `durationSeconds`

  La duración del vídeo en proceso, para calcular el progreso.

- `processControl`

  El control que permite suspender, reanudar y terminar el proceso.

- `onProgress`

  Se llama con el progreso (0–1), desde un hilo secundario. Requiere la opción `-progress pipe:1` y una duración.

#### Devuelve

La salida del proceso.

#### Errores

[`AppError`](/CodecLab/es/apperror/) con las últimas líneas útiles de stderr si el proceso termina con un código distinto de cero; `CancellationError` si se ha cancelado la tarea.

## Véase también

### Codificación y herramientas externas

- `struct` [`EncodingService`](/CodecLab/es/encodingservice/)

  La codificación de un vídeo con FFmpeg, según los ajustes de un experimento.

- `struct` [`AudioEncodingService`](/CodecLab/es/audioencodingservice/)

  La codificación de la pista de audio de un archivo en AAC, en un archivo .m4a: es el trabajo de Experimentos de audio.

- `struct` [`EncodingServiceOutput`](/CodecLab/es/encodingserviceoutput/)

  El resultado de una codificación de vídeo lograda: las medidas del archivo producido y, para las codificaciones por software, el QP de cada fotograma.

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

- `enum` [`MediaToolPaths`](/CodecLab/es/mediatoolpaths/)

  Dónde busca CodecLab FFmpeg y FFprobe: en la carpeta en la que los instala Homebrew en los Mac con chip de Apple, `/opt/homebrew/bin`.

- `struct` [`AppError`](/CodecLab/es/apperror/)

  Un error con un mensaje ya listo para mostrarlo al usuario, en italiano y sin detalles técnicos superfluos.

- `protocol` [`MediaServices`](/CodecLab/es/mediaservices/)

  Las operaciones que ejecutan FFmpeg o FFprobe, usadas por [`AppViewModel`](/CodecLab/es/appviewmodel/) y [`JobFactory`](/CodecLab/es/jobfactory/).

- `struct` [`FFmpegServices`](/CodecLab/es/ffmpegservices/)

  Los servicios reales, que ejecutan FFmpeg y FFprobe.
