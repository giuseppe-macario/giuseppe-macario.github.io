---
title: "SystemView"
kind: struct
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Views/SystemView.swift#L14-L257"
---

La sección Sistema, la primera que se ve: qué hay en el Mac y qué necesita CodecLab.

```swift
struct SystemView: View
```

## Descripción general

Muestra el Mac en uso (chip, CPU, memoria, versión de macOS) y el estado de lo que usa la app: los codificadores por hardware H.264 y HEVC, FFmpeg y FFprobe de Homebrew, libvmaf para el análisis de calidad, el codificador AAC de Apple y el modelo lingüístico de Apple Intelligence, cada uno con su versión o descripción. Si falta algo esencial, aquí se descubre.

## Propiedades

### <a id="body" href="#body">`body`</a>

```swift
var body: some View { get }
```

## Véase también

### Secciones de la ventana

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

- `class` [`AudioPreviewPlayer`](/CodecLab/es/audiopreviewplayer/)

  Reproduce los archivos .m4a de los experimentos de audio y los archivos originales, uno cada vez.

- `struct` [`ReportView`](/CodecLab/es/reportview/)

  La sección Informes: el punto de llegada del trabajo sobre un archivo.

- `struct` [`SearchView`](/CodecLab/es/searchview/)

  La sección Buscar codificaciones: encontrar las codificaciones escribiendo lo que se busca, por ejemplo «HEVC via hardware con VMAF sopra 90» (HEVC por hardware con VMAF superior a 90).
