---
title: "ComplexityProbe"
kind: enum
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Services/ComplexityProbe.swift#L17-L110"
---

La codificación de prueba que mide lo difícil que es comprimir un vídeo, para elegir los bitrates de «Crea serie» (Crear serie).

```swift
enum ComplexityProbe
```

## Descripción general

El vídeo se codifica con x264 a calidad constante (CRF 23): en este modo el codificador no persigue un bitrate, sino una calidad, así que el bitrate que obtiene dice cuántos bits necesita ese contenido. Un vídeo casi quieto necesita pocos; uno con mucho movimiento o lleno de detalles, muchos. Así la escala de la serie se adapta al vídeo en lugar de ser fija.

Los vídeos de hasta 30 segundos se prueban enteros; los más largos, con tres muestras de 5 segundos, tomadas en el centro de cada tercio, para no esperar demasiado.

## Propiedades de tipo

### <a id="crf" href="#crf">`crf`</a>

```swift
static let crf = 23
```

El nivel de calidad de la prueba: el CRF predeterminado de x264.

### <a id="preset" href="#preset">`preset`</a>

```swift
static let preset = "veryfast"
```

El preset de x264: rápido, porque la prueba solo debe medir, no producir un archivo para ver.

### <a id="sampleseconds" href="#sampleseconds">`sampleSeconds`</a>

```swift
static let sampleSeconds = 5.0
```

La duración de cada muestra, en segundos. No menos: cada muestra empieza con un fotograma I, que pesa más que los demás y en muestras breves inflaría la estimación.

### <a id="wholevideolimitseconds" href="#wholevideolimitseconds">`wholeVideoLimitSeconds`</a>

```swift
static let wholeVideoLimitSeconds = 30.0
```

Hasta esta duración el vídeo se codifica entero: la prueba cuesta poco.

## Métodos de tipo

### <a id="samples(start:duration:)" href="#samples(start:duration:)">`samples(start:duration:)`</a>

```swift
static func samples(
    start: Double,
    duration: Double
) -> [ClipRange]
```

Las partes del vídeo que se van a codificar.

Un vídeo breve se codifica entero. Uno largo se divide en tres partes iguales, y de cada una se toman los 5 segundos centrales (alrededor de 1/6, 1/2 y 5/6 de la duración): así el inicio y el final, a menudo con títulos, fundidos o negro, quedan fuera, y la elección es siempre la misma para el mismo archivo.

#### Parámetros

- `start`

  El inicio de la parte del vídeo usada por la serie, en segundos (0, o el inicio del fragmento).

- `duration`

  Su duración, en segundos.

#### Devuelve

Las muestras, en orden.

### <a id="arguments(sourceurl:sample:destinationurl:)" href="#arguments(sourceurl:sample:destinationurl:)">`arguments(sourceURL:sample:destinationURL:)`</a>

```swift
static func arguments(
    sourceURL: URL,
    sample: ClipRange,
    destinationURL: URL
) -> [String]
```

Los argumentos de FFmpeg para codificar una muestra.

Solo la pista de vídeo, con x264 en preset rápido, escrita como flujo H.264 sin contenedor: el tamaño del archivo es el de los datos de vídeo únicamente.

### <a id="referencebitratekbps(sourceurl:start:duration:processcontrol:)" href="#referencebitratekbps(sourceurl:start:duration:processcontrol:)">`referenceBitrateKbps(sourceURL:start:duration:processControl:)`</a>

```swift
static func referenceBitrateKbps(
    sourceURL: URL,
    start: Double,
    duration: Double,
    processControl: FFmpegProcessControl? = nil
) async throws -> Double
```

El bitrate de referencia del vídeo: el bitrate medio de la codificación de prueba.

#### Parámetros

- `sourceURL`

  El archivo original.

- `start`

  El inicio de la parte del vídeo usada por la serie, en segundos.

- `duration`

  Su duración, en segundos.

- `processControl`

  El control del trabajo, para pausar y cancelar; `nil` fuera de la cola.

#### Devuelve

El bitrate en kb/s.

#### Errores

Un error de FFmpeg, o si la prueba no produce datos.

## Véase también

### Análisis del vídeo original

- `struct` [`SourceAnalysisResult`](/CodecLab/es/sourceanalysisresult/)

  El examen de los fotogramas del archivo original: cuántos I, P y B contiene y su secuencia.

- `struct` [`ComplexityMeasurement`](/CodecLab/es/complexitymeasurement/)

  El resultado de la codificación de prueba sobre todo el archivo original, mostrado en la Biblioteca.

- `struct` [`FileFingerprint`](/CodecLab/es/filefingerprint/)

  La huella de un archivo: tamaño y fecha de modificación.
