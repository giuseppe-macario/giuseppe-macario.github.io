---
title: "AudioEncodingService"
kind: struct
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Services/EncodingService.swift#L383-L461"
---

La codificación de la pista de audio de un archivo en AAC, en un archivo .m4a: es el trabajo de Experimentos de audio.

```swift
struct AudioEncodingService
```

## Descripción general

Codifica la primera pista de audio, del archivo entero o de un fragmento, con el codificador y el bitrate elegidos, y mide el archivo producido.

## Métodos

### <a id="encode(_:sourceurl:outputurl:processcontrol:elapsedduration:onprogress:)" href="#encode(_:sourceurl:outputurl:processcontrol:elapsedduration:onprogress:)">`encode(_:sourceURL:outputURL:processControl:elapsedDuration:onProgress:)`</a>

```swift
func encode(
    _ experiment: AudioExperiment,
    sourceURL: URL,
    outputURL: URL,
    processControl: FFmpegProcessControl,
    elapsedDuration: () -> TimeInterval,
    onProgress: @escaping @Sendable (Double) -> Void
) async throws -> (bookmark: Data, info: AudioOutputInfo)
```

Codifica la pista de audio y mide el archivo producido.

#### Parámetros

- `experiment`

  El experimento de audio: codificador, bitrate y fragmento.

- `sourceURL`

  El archivo original.

- `outputURL`

  El destino (.m4a).

- `processControl`

  El control para pausar y cancelar.

- `elapsedDuration`

  Devuelve el tiempo de trabajo transcurrido, sin contar las pausas.

- `onProgress`

  Se llama con el progreso (0–1), desde un hilo secundario.

#### Devuelve

El marcador y las medidas del archivo producido.

#### Errores

[`AppError`](/CodecLab/es/apperror/) si el original no tiene audio o si FFmpeg falla; `CancellationError` si la codificación se cancela.

## Véase también

### Codificación y herramientas externas

- `struct` [`EncodingService`](/CodecLab/es/encodingservice/)

  La codificación de un vídeo con FFmpeg, según los ajustes de un experimento.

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

- `enum` [`MediaToolPaths`](/CodecLab/es/mediatoolpaths/)

  Dónde busca CodecLab FFmpeg y FFprobe: en la carpeta en la que los instala Homebrew en los Mac con chip de Apple, `/opt/homebrew/bin`.

- `struct` [`AppError`](/CodecLab/es/apperror/)

  Un error con un mensaje ya listo para mostrarlo al usuario, en italiano y sin detalles técnicos superfluos.

- `protocol` [`MediaServices`](/CodecLab/es/mediaservices/)

  Las operaciones que ejecutan FFmpeg o FFprobe, usadas por [`AppViewModel`](/CodecLab/es/appviewmodel/) y [`JobFactory`](/CodecLab/es/jobfactory/).

- `struct` [`FFmpegServices`](/CodecLab/es/ffmpegservices/)

  Los servicios reales, que ejecutan FFmpeg y FFprobe.
