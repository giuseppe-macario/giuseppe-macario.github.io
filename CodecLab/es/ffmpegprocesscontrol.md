---
title: "FFmpegProcessControl"
kind: class
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Services/MediaTools.swift#L523-L621"
---

El mando a distancia del proceso FFmpeg en ejecución: permite suspenderlo, reanudarlo y terminarlo.

```swift
nonisolated final class FFmpegProcessControl: @unchecked Sendable
```

## Descripción general

Las órdenes recibidas antes de que el proceso empiece se aplican en cuanto empieza. Lo usan tanto la interfaz como el hilo que ejecuta el proceso: el acceso está protegido por un lock.

## Propiedades

### <a id="ispauserequested" href="#ispauserequested">`isPauseRequested`</a>

```swift
var isPauseRequested: Bool { get }
```

Verdadero si se ha pedido una pausa que aún no se ha reanudado, aunque no haya ningún proceso en curso.

## Métodos

### <a id="install(_:)" href="#install(_:)">`install(_:)`</a>

```swift
func install(_ process: Process)
```

Vincula el proceso recién iniciado, aplicando una pausa o una cancelación ya solicitadas.

#### Parámetros

- `process`

  El proceso iniciado.

### <a id="clear(_:)" href="#clear(_:)">`clear(_:)`</a>

```swift
func clear(_ process: Process)
```

Desvincula el proceso terminado.

La pausa solicitada sigue siendo válida: un trabajo puede ejecutar varios procesos uno tras otro (por ejemplo, las dos pasadas de una codificación), y una pausa pedida mientras uno termina debe aplicarse al siguiente, no perderse.

#### Parámetros

- `process`

  El proceso terminado; si entretanto se ha vinculado otro, no sucede nada.

### <a id="pause()" href="#pause()">`pause()`</a>

```swift
func pause()
```

Suspende el proceso (señal SIGSTOP).

### <a id="resume()" href="#resume()">`resume()`</a>

```swift
func resume()
```

Reanuda el proceso suspendido (señal SIGCONT).

### <a id="cancel()" href="#cancel()">`cancel()`</a>

```swift
func cancel()
```

Termina el proceso e impide que se ejecute un proceso vinculado más tarde.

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
