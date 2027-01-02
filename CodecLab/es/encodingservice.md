---
title: "EncodingService"
kind: struct
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Services/EncodingService.swift#L42-L375"
---

La codificación de un vídeo con FFmpeg, según los ajustes de un experimento.

```swift
struct EncodingService
```

## Descripción general

Traduce [`EncodingSettings`](/CodecLab/es/encodingsettings/) a los argumentos de FFmpeg (codificador, perfil, control del bitrate, GOP, fotogramas B, audio, fragmento), ejecuta las dos pasadas cuando hacen falta, escribe primero un archivo parcial que pasa a ser definitivo solo si la codificación tiene éxito y, por último, mide el archivo producido con FFprobe. Para x264 y x265 recoge también el QP de cada fotograma de sus registros.

## Métodos

### <a id="encode(settings:sourceurl:outputurl:processcontrol:elapsedduration:onprogress:)" href="#encode(settings:sourceurl:outputurl:processcontrol:elapsedduration:onprogress:)">`encode(settings:sourceURL:outputURL:processControl:elapsedDuration:onProgress:)`</a>

```swift
func encode(
    settings: EncodingSettings,
    sourceURL: URL,
    outputURL: URL,
    processControl: FFmpegProcessControl,
    elapsedDuration: () -> TimeInterval,
    onProgress: @escaping @Sendable (Double) -> Void
) async throws -> EncodingServiceOutput
```

Codifica el vídeo según los ajustes y mide el archivo producido.

#### Parámetros

- `settings`

  Los ajustes de codificación.

- `sourceURL`

  El archivo original.

- `outputURL`

  El destino.

- `processControl`

  El control para pausar y cancelar.

- `elapsedDuration`

  Devuelve el tiempo de trabajo transcurrido, sin contar las pausas. El tiempo de codificación guardado es solo el de los procesos de FFmpeg que codifican: las lecturas con FFprobe antes y después no cuentan, porque falsearían la comparación entre codificadores.

- `onProgress`

  Se llama con el progreso (0–1), desde un hilo secundario.

#### Devuelve

El nombre, el marcador y las medidas del archivo producido.

#### Errores

[`AppError`](/CodecLab/es/apperror/) si el original no tiene vídeo, si el audio no se puede copiar o si FFmpeg falla; `CancellationError` si la codificación se cancela.

## Métodos de tipo

### <a id="partialurl(for:)" href="#partialurl(for:)">`partialURL(for:)`</a>

```swift
static func partialURL(for outputURL: URL) -> URL
```

El archivo en el que FFmpeg escribe durante la codificación, oculto en la misma carpeta que el destino.

Se convierte en el archivo final solo si la codificación tiene éxito: un error o una cancelación, por tanto, no tocan un posible resultado anterior.

#### Parámetros

- `outputURL`

  El destino de la codificación.

#### Devuelve

Por ejemplo `.video.mp4.partial` junto a `video.mp4`.

### <a id="moveintoplace(_:to:)" href="#moveintoplace(_:to:)">`moveIntoPlace(_:to:)`</a>

```swift
static func moveIntoPlace(
    _ partialURL: URL,
    to outputURL: URL
) throws
```

Pone el archivo temporal de una codificación lograda en el lugar del destino.

#### Parámetros

- `partialURL`

  El archivo temporal.

- `outputURL`

  El destino, que se sustituye si ya existe.

#### Errores

Un error si no se consigue moverlo.

### <a id="arguments(settings:sourceurl:destinationurl:csvurl:twopass:)" href="#arguments(settings:sourceurl:destinationurl:csvurl:twopass:)">`arguments(settings:sourceURL:destinationURL:csvURL:twoPass:)`</a>

```swift
static func arguments(
    settings: EncodingSettings,
    sourceURL: URL,
    destinationURL: URL,
    csvURL: URL?,
    twoPass: TwoPass? = nil
) -> [String]
```

Los argumentos de FFmpeg para una codificación de vídeo.

#### Parámetros

- `settings`

  Los ajustes de codificación.

- `sourceURL`

  El archivo original.

- `destinationURL`

  El archivo que se va a escribir (el temporal).

- `csvURL`

  Dónde debe escribir libx265 el QP por fotograma; `nil` para los demás codificadores.

- `twoPass`

  La pasada, para las codificaciones de dos pasadas; `nil` para las de una.

#### Devuelve

Los argumentos, en el orden que exige FFmpeg.

## Estructura <a id="twopass" href="#twopass">`TwoPass`</a>

```swift
struct TwoPass
```

Una pasada de una codificación de dos pasadas (solo codificadores por software, control por bitrate).

## Propiedades de TwoPass

### <a id="twopass/number" href="#twopass/number">`number`</a>

```swift
let number: Int
```

1: analiza el vídeo y escribe las estadísticas; 2: codifica usándolas.

### <a id="twopass/statsurl" href="#twopass/statsurl">`statsURL`</a>

```swift
let statsURL: URL
```

El archivo de estadísticas: para x264, el prefijo de sus archivos; para x265, el propio archivo.

## Véase también

### Codificación y herramientas externas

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

- `enum` [`MediaToolPaths`](/CodecLab/es/mediatoolpaths/)

  Dónde busca CodecLab FFmpeg y FFprobe: en la carpeta en la que los instala Homebrew en los Mac con chip de Apple, `/opt/homebrew/bin`.

- `struct` [`AppError`](/CodecLab/es/apperror/)

  Un error con un mensaje ya listo para mostrarlo al usuario, en italiano y sin detalles técnicos superfluos.

- `protocol` [`MediaServices`](/CodecLab/es/mediaservices/)

  Las operaciones que ejecutan FFmpeg o FFprobe, usadas por [`AppViewModel`](/CodecLab/es/appviewmodel/) y [`JobFactory`](/CodecLab/es/jobfactory/).

- `struct` [`FFmpegServices`](/CodecLab/es/ffmpegservices/)

  Los servicios reales, que ejecutan FFmpeg y FFprobe.
