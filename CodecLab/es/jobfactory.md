---
title: "JobFactory"
kind: class
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/App/JobFactory.swift#L13-L533"
---

La preparación de los trabajos de la cola: es la función [`prepare`](/CodecLab/es/jobqueue/#prepare) de la cola.

```swift
@MainActor
final class JobFactory
```

## Descripción general

Cada trabajo se prepara cuando llega al frente de la cola, no cuando se pone en cola: mientras tanto, con una cola larga, un archivo podría haber desaparecido o un experimento haberse eliminado. Todo el trabajo de FFmpeg que ocupa el Mac pasa por aquí, uno cada vez, para que los tiempos medidos sigan siendo comparables y cada trabajo se pueda pausar o cancelar.

## Inicializadores

### <a id="init(library:records:tools:services:queue:report:)" href="#init(library:records:tools:services:queue:report:)">`init(library:records:tools:services:queue:report:)`</a>

```swift
init(
    library: LibraryStore,
    records: ExperimentRecords,
    tools: ToolStatus,
    services: any MediaServices,
    queue: JobQueue,
    report: @escaping (Error, String?) -> Void
)
```

Crea la preparación de los trabajos, con los componentes de la app que necesita.

#### Parámetros

- `library`

  La Biblioteca.

- `records`

  Experimentos, análisis y experimentos de audio.

- `tools`

  El estado de las herramientas.

- `services`

  Las operaciones que ejecutan FFmpeg y FFprobe.

- `queue`

  La cola, para quitar trabajos y poner en cola los de las series.

- `report`

  Cómo mostrar un error al usuario.

## Métodos

### <a id="prepare(_:)" href="#prepare(_:)">`prepare(_:)`</a>

```swift
func prepare(_ next: QueuedJob) -> PreparedJob?
```

Prepara el trabajo que ha llegado al frente de la cola.

#### Parámetros

- `next`

  El trabajo.

#### Devuelve

El trabajo listo, o `nil` si no puede empezar (el error, si lo hay, se muestra).

### <a id="reservedoutputpaths()" href="#reservedoutputpaths()">`reservedOutputPaths()`</a>

```swift
func reservedOutputPaths() -> Set<String>
```

Los archivos que los trabajos en cola aún deben producir: no hay que asignarlos a otras codificaciones.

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

- `struct` [`JobContext`](/CodecLab/es/jobcontext/)

  Lo que la cola pone a disposición del trabajo en ejecución: la manera de comunicar fase y progreso, el control del proceso FFmpeg (con el que la cola puede pausarlo o terminarlo) y el cronómetro, que excluye las pausas.

- `struct` [`JobProgressView`](/CodecLab/es/jobprogressview/)

  El progreso del trabajo en curso (codificación, análisis, codificación de audio, análisis de un original o preparación de una serie), con los botones para pausarlo o cancelarlo.

- `struct` [`SeriesRequest`](/CodecLab/es/seriesrequest/)

  Lo que hace falta para preparar una serie cuando su trabajo llega al frente de la cola.

- `enum` [`OutputNaming`](/CodecLab/es/outputnaming/)

  Los nombres de los archivos producidos por las series.

- `struct` [`PartialFileJournal`](/CodecLab/es/partialfilejournal/)

  El archivo parcial que una codificación está escribiendo, anotado en las preferencias de la app.
