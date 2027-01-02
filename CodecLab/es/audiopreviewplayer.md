---
title: "AudioPreviewPlayer"
kind: class
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Views/AudioPreviewPlayer.swift#L16-L114"
---

Reproduce los archivos .m4a de los experimentos de audio y los archivos originales, uno cada vez.

```swift
@MainActor
@Observable
final class AudioPreviewPlayer
```

## Descripción general

Las medidas dicen cuánto pesa una pista; la escucha dice cómo suena. Iniciar un archivo detiene el que está en curso, así se pueden comparar el original y los distintos bitrates pasando de uno a otro. Del original se escucha solo el fragmento codificado, si la serie usa uno. La reproducción se detiene sola al final.

Usa AVPlayer, que lee también la pista de audio de los archivos de vídeo. Los formatos que AVFoundation no sabe reproducir (por ejemplo, algunos MKV) se señalan con un error.

## Propiedades

### <a id="playing" href="#playing">`playing`</a>

```swift
private(set) var playing: Track?
```

El archivo en reproducción; `nil` si no suena nada.

### <a id="loading" href="#loading">`loading`</a>

```swift
private(set) var loading: Track?
```

El archivo que se está abriendo; `nil` si no se está abriendo ninguno.

## Métodos

### <a id="play(_:url:clip:)" href="#play(_:url:clip:)">`play(_:url:clip:)`</a>

```swift
func play(
    _ track: Track,
    url: URL,
    clip: ClipRange? = nil
) async throws
```

Reproduce un archivo, deteniendo el que está en curso.

#### Parámetros

- `track`

  Qué se escucha.

- `url`

  El archivo.

- `clip`

  El fragmento que se va a escuchar; `nil` para el archivo entero.

#### Errores

Un error si el archivo no se abre o no tiene un audio que AVFoundation sepa reproducir.

### <a id="stop()" href="#stop()">`stop()`</a>

```swift
func stop()
```

Detiene la reproducción, o la apertura de un archivo, si la hay.

## Enumeración <a id="track" href="#track">`Track`</a>

```swift
enum Track: Hashable
```

Qué se está escuchando.

## Casos de Track

### <a id="track/encoded(_:)" href="#track/encoded(_:)">`encoded(_:)`</a>

```swift
case encoded(UUID)
```

El archivo codificado de un experimento de audio.

### <a id="track/original(_:)" href="#track/original(_:)">`original(_:)`</a>

```swift
case original(String)
```

El original de un grupo de experimentos (mismo archivo y mismo fragmento).

## Véase también

### Secciones de la ventana

- `struct` [`SystemView`](/CodecLab/es/systemview/)

  La sección Sistema, la primera que se ve: qué hay en el Mac y qué necesita CodecLab.

- `struct` [`LibraryView`](/CodecLab/es/libraryview/)

  La sección Biblioteca: los archivos originales con los que trabajar.

- `struct` [`SourceDetailView`](/CodecLab/es/sourcedetailview/)

  El detalle del archivo seleccionado en la Biblioteca: contenedor, pistas, bitrate y análisis del vídeo original.

- `struct` [`MediaDetailsView`](/CodecLab/es/mediadetailsview/)

  La información del contenedor y las pistas de un archivo, con el análisis del bitrate (constante o variable).

- `struct` [`ExperimentsView`](/CodecLab/es/experimentsview/)

  La sección Experimentos de vídeo: donde se preparan y se lanzan las codificaciones.

- `struct` [`AnalysisView`](/CodecLab/es/analysisview/)

  La sección Análisis de calidad: donde se leen los resultados de los análisis y se comparan las codificaciones.

- `struct` [`AudioView`](/CodecLab/es/audioview/)

  La sección Experimentos de audio: cuánto pesa la pista de audio de un archivo a distintos bitrates AAC.

- `struct` [`ReportView`](/CodecLab/es/reportview/)

  La sección Informes: el punto de llegada del trabajo sobre un archivo.

- `struct` [`SearchView`](/CodecLab/es/searchview/)

  La sección Buscar codificaciones: encontrar las codificaciones escribiendo lo que se busca, por ejemplo «HEVC via hardware con VMAF sopra 90» (HEVC por hardware con VMAF superior a 90).
