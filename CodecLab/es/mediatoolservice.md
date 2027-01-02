---
title: "MediaToolService"
kind: struct
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Services/MediaTools.swift#L62-L226"
---

La verificación, al iniciar, de que el Mac tiene todo lo que CodecLab necesita.

```swift
struct MediaToolService
```

## Descripción general

Comprueba que FFmpeg y FFprobe existan y lee sus versiones, prueba a codificar un fotograma con los codificadores por hardware (siempre aparecen en la lista, pero funcionan solo si el chip los admite) y busca libvmaf y el codificador AAC de Apple en las listas de FFmpeg. El resultado aparece en Sistema y, si falta algo esencial, en un aviso en la parte superior de cada sección.

## Métodos

### <a id="check()" href="#check()">`check()`</a>

```swift
func check() async throws -> MediaToolStatus
```

Verifica las herramientas: versiones, codificadores por hardware, libvmaf y AAC de AudioToolbox.

#### Devuelve

El estado de cada componente.

#### Errores

[`AppError`](/CodecLab/es/apperror/) si FFmpeg o FFprobe faltan o no se inician.

## Métodos de tipo

### <a id="description(of:in:)" href="#description(of:in:)">`description(of:in:)`</a>

```swift
static func description(
    of name: String,
    in lines: [Substring]
) -> String?
```

La descripción de un componente en una lista de FFmpeg; `nil` si el componente no está.

Las líneas son del tipo " V....D h264_videotoolbox VideoToolbox H.264 Encoder (codec h264)" o " ... libvmaf VV->V Calculate the VMAF between two video streams.": el nombre es la segunda palabra; en los filtros, después del nombre, está también el tipo de entradas y salidas ("VV->V").

#### Parámetros

- `name`

  El nombre del componente, por ejemplo `libvmaf` o `aac_at`.

- `lines`

  Las líneas de la lista.

### <a id="homebrewversion(of:)" href="#homebrewversion(of:)">`homebrewVersion(of:)`</a>

```swift
static func homebrewVersion(of package: String) -> String?
```

La versión de un paquete de Homebrew, a partir del nombre de su carpeta en /opt/homebrew/Cellar (la más reciente, si hay más de una); `nil` si el paquete no está instalado así.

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
