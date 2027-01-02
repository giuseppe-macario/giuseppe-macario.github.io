---
title: "JobContext"
description: "Lo que la cola ofrece al trabajo en ejecución: cómo comunicar fase y progreso, el control del proceso FFmpeg y un cronómetro que excluye las pausas."
kind: struct
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/App/JobQueue.swift#L111-L120"
---

Lo que la cola pone a disposición del trabajo en ejecución: la manera de comunicar fase y progreso, el control del proceso FFmpeg (con el que la cola puede pausarlo o terminarlo) y el cronómetro, que excluye las pausas.

```swift
struct JobContext
```

## Propiedades

### <a id="job" href="#job">`job`</a>

```swift
let job: ActiveJob
```

La descripción del trabajo: el trabajo puede actualizar su fase y su progreso.

### <a id="control" href="#control">`control`</a>

```swift
let control: FFmpegProcessControl
```

El control que se pasa a FFmpeg, para pausar y cancelar.

### <a id="elapsedduration" href="#elapsedduration">`elapsedDuration`</a>

```swift
let elapsedDuration: () -> TimeInterval
```

Devuelve el tiempo de trabajo transcurrido, sin contar las pausas.

### <a id="onprogress" href="#onprogress">`onProgress`</a>

```swift
let onProgress: @Sendable (Double) -> Void
```

Actualiza el progreso; se puede llamar desde cualquier hilo.

## Véase también

### La cola de trabajos

- `class` [`JobQueue`](/CodecLab/es/jobqueue/)

  La cola de trabajos de FFmpeg: ejecuta un trabajo cada vez, en el orden en que se han pedido.

- `class` [`ActiveJob`](/CodecLab/es/activejob/)

  El trabajo en ejecución en este momento: una codificación, un análisis de calidad, una codificación de audio, el análisis de un vídeo original o la preparación de una serie.

- `struct` [`QueuedJob`](/CodecLab/es/queuedjob/)

  Un trabajo en espera en la cola: empieza cuando los anteriores han terminado.

- `struct` [`PreparedJob`](/CodecLab/es/preparedjob/)

  Un trabajo listo para empezar: cómo mostrarlo al usuario y qué ejecutar.

- `struct` [`JobProgressView`](/CodecLab/es/jobprogressview/)

  El progreso del trabajo en curso (codificación, análisis, codificación de audio, análisis de un original o preparación de una serie), con los botones para pausarlo o cancelarlo.

- `class` [`JobFactory`](/CodecLab/es/jobfactory/)

  La preparación de los trabajos de la cola: es la función [`prepare`](/CodecLab/es/jobqueue/#prepare) de la cola.

- `struct` [`SeriesRequest`](/CodecLab/es/seriesrequest/)

  Lo que hace falta para preparar una serie cuando su trabajo llega al frente de la cola.

- `enum` [`OutputNaming`](/CodecLab/es/outputnaming/)

  Los nombres de los archivos producidos por las series.

- `struct` [`PartialFileJournal`](/CodecLab/es/partialfilejournal/)

  El archivo parcial que una codificación está escribiendo, anotado en las preferencias de la app.
