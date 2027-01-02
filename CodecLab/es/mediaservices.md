---
title: "MediaServices"
kind: protocol
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Services/MediaServices.swift#L11-L60"
---

Las operaciones que ejecutan FFmpeg o FFprobe, usadas por [`AppViewModel`](/CodecLab/es/appviewmodel/) y [`JobFactory`](/CodecLab/es/jobfactory/).

```swift
@MainActor
protocol MediaServices
```

## Descripción general

Existe por un solo motivo: probar los flujos de la app sin iniciar FFmpeg. La implementación real ([`FFmpegServices`](/CodecLab/es/ffmpegservices/)) se limita a llamar a los servicios que hacen el trabajo.

## Métodos

### <a id="checktools()" href="#checktools()">`checkTools()`</a>

```swift
func checkTools() async throws -> MediaToolStatus
```

Verifica FFmpeg, FFprobe y sus componentes ([`MediaToolService`](/CodecLab/es/mediatoolservice/)).

### <a id="probe(_:)" href="#probe(_:)">`probe(_:)`</a>

```swift
func probe(_ url: URL) async throws -> FFprobeDocument
```

Formato y pistas de un archivo ([`FFprobeService`](/CodecLab/es/ffprobeservice/)).

### <a id="analyzebitrate(_:streams:)" href="#analyzebitrate(_:streams:)">`analyzeBitrate(_:streams:)`</a>

```swift
func analyzeBitrate(
    _ url: URL,
    streams: [FFprobeStream]
) async throws -> [Int: StreamBitrateAnalysis]
```

El bitrate (constante o variable) de cada pista, en los primeros 60 segundos.

### <a id="frametypes(_:processcontrol:)" href="#frametypes(_:processcontrol:)">`frameTypes(_:processControl:)`</a>

```swift
func frameTypes(
    _ url: URL,
    processControl: FFmpegProcessControl
) async throws -> [String]
```

El tipo de cada fotograma de la primera pista de vídeo.

### <a id="referencebitratekbps(_:start:duration:processcontrol:)" href="#referencebitratekbps(_:start:duration:processcontrol:)">`referenceBitrateKbps(_:start:duration:processControl:)`</a>

```swift
func referenceBitrateKbps(
    _ url: URL,
    start: Double,
    duration: Double,
    processControl: FFmpegProcessControl
) async throws -> Double
```

El bitrate de la codificación de prueba, en kb/s ([`ComplexityProbe`](/CodecLab/es/complexityprobe/)).

### <a id="encodevideo(settings:sourceurl:outputurl:processcontrol:elapsedduration:onprogress:)" href="#encodevideo(settings:sourceurl:outputurl:processcontrol:elapsedduration:onprogress:)">`encodeVideo(settings:sourceURL:outputURL:processControl:elapsedDuration:onProgress:)`</a>

```swift
func encodeVideo(
    settings: EncodingSettings,
    sourceURL: URL,
    outputURL: URL,
    processControl: FFmpegProcessControl,
    elapsedDuration: () -> TimeInterval,
    onProgress: @escaping @Sendable (Double) -> Void
) async throws -> EncodingServiceOutput
```

La codificación de vídeo de un experimento ([`EncodingService`](/CodecLab/es/encodingservice/)).

### <a id="encodeaudio(_:sourceurl:outputurl:processcontrol:elapsedduration:onprogress:)" href="#encodeaudio(_:sourceurl:outputurl:processcontrol:elapsedduration:onprogress:)">`encodeAudio(_:sourceURL:outputURL:processControl:elapsedDuration:onProgress:)`</a>

```swift
func encodeAudio(
    _ experiment: AudioExperiment,
    sourceURL: URL,
    outputURL: URL,
    processControl: FFmpegProcessControl,
    elapsedDuration: () -> TimeInterval,
    onProgress: @escaping @Sendable (Double) -> Void
) async throws -> (bookmark: Data, info: AudioOutputInfo)
```

La codificación de audio de un experimento de audio ([`AudioEncodingService`](/CodecLab/es/audioencodingservice/)).

### <a id="analyzequality(experiment:sourceurl:outputurl:processcontrol:elapsedduration:onstage:onvmafstarted:onprogress:)" href="#analyzequality(experiment:sourceurl:outputurl:processcontrol:elapsedduration:onstage:onvmafstarted:onprogress:)">`analyzeQuality(experiment:sourceURL:outputURL:processControl:elapsedDuration:onStage:onVMAFStarted:onProgress:)`</a>

```swift
func analyzeQuality(
    experiment: EncodingExperiment,
    sourceURL: URL,
    outputURL: URL,
    processControl: FFmpegProcessControl,
    elapsedDuration: () -> TimeInterval,
    onStage: (String) -> Void,
    onVMAFStarted: (_ isProgressDeterminate: Bool) -> Void,
    onProgress: @escaping @Sendable (Double) -> Void
) async throws -> QualityAnalysisOutput
```

El análisis de calidad de un experimento codificado ([`QualityAnalysisService`](/CodecLab/es/qualityanalysisservice/)).

### <a id="extractframe(from:index:clip:)" href="#extractframe(from:index:clip:)">`extractFrame(from:index:clip:)`</a>

```swift
func extractFrame(
    from url: URL,
    index: Int,
    clip: ClipRange?
) async throws -> Data
```

Un fotograma como imagen PNG.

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

- `enum` [`MediaToolPaths`](/CodecLab/es/mediatoolpaths/)

  Dónde busca CodecLab FFmpeg y FFprobe: en la carpeta en la que los instala Homebrew en los Mac con chip de Apple, `/opt/homebrew/bin`.

- `struct` [`AppError`](/CodecLab/es/apperror/)

  Un error con un mensaje ya listo para mostrarlo al usuario, en italiano y sin detalles técnicos superfluos.

- `struct` [`FFmpegServices`](/CodecLab/es/ffmpegservices/)

  Los servicios reales, que ejecutan FFmpeg y FFprobe.
