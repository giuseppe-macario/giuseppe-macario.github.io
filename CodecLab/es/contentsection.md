---
title: "ContentSection"
kind: enum
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/App/CodecLabApp.swift#L46-L61"
---

Las secciones de la barra lateral, en el orden en que se trabaja.

```swift
enum ContentSection: Hashable
```

## Descripción general

Se empieza por Sistema (las herramientas instaladas) y Biblioteca (los archivos originales), se sigue con los experimentos de vídeo y audio y con el análisis de calidad, y se llega a los informes y a la búsqueda.

## Casos

### <a id="library" href="#library">`library`</a>

```swift
case library
```

Los archivos importados y su información.

### <a id="experiments" href="#experiments">`experiments`</a>

```swift
case experiments
```

Los experimentos de vídeo: configuración, codificación, series de comparación.

### <a id="analysis" href="#analysis">`analysis`</a>

```swift
case analysis
```

El análisis de calidad: métricas, curvas, peores fotogramas.

### <a id="audio" href="#audio">`audio`</a>

```swift
case audio
```

Los experimentos de audio.

### <a id="search" href="#search">`search`</a>

```swift
case search
```

La búsqueda con palabras entre experimentos, análisis e informes, con Apple Intelligence.

### <a id="report" href="#report">`report`</a>

```swift
case report
```

El informe sobre un archivo original: el punto de llegada del trabajo.

### <a id="system" href="#system">`system`</a>

```swift
case system
```

El Mac en uso y el estado de FFmpeg y de sus componentes; es la sección inicial.

## Véase también

### La app y su estado

- `struct` [`CodecLabApp`](/CodecLab/es/codeclabapp/)

  El punto de entrada de CodecLab: abre la ventana principal y, a petición, las ventanas de los gráficos ampliados.

- `struct` [`ContentView`](/CodecLab/es/contentview/)

  La ventana principal: a la izquierda la barra lateral con las secciones, a la derecha la sección elegida.

- `class` [`AppViewModel`](/CodecLab/es/appviewmodel/)

  El punto de encuentro entre la interfaz y el resto de la app.

- `class` [`ToolStatus`](/CodecLab/es/toolstatus/)

  Lo que hay en el Mac: las versiones de FFmpeg y FFprobe y los componentes que CodecLab necesita.

- `class` [`LibraryStore`](/CodecLab/es/librarystore/)

  Los archivos originales de la Biblioteca, guardados en `MediaLibrary.json`.

- `class` [`ExperimentRecords`](/CodecLab/es/experimentrecords/)

  Los experimentos y sus resultados, guardados en `EncodingExperiments.json`, `QualityAnalysis.json` y `AudioExperiments.json`, más los valores por fotograma ([`FrameDataStore`](/CodecLab/es/framedatastore/)).
