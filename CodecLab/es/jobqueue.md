---
title: "JobQueue"
kind: class
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/App/JobQueue.swift#L132-L348"
---

La cola de trabajos de FFmpeg: ejecuta un trabajo cada vez, en el orden en que se han pedido.

```swift
@Observable
final class JobQueue
```

## Descripción general

Las codificaciones y los análisis ocupan mucho el Mac; ejecutarlos en paralelo no los haría más rápidos y falsearía los tiempos medidos. Por eso pasa por aquí todo el trabajo que decodifica o codifica un vídeo entero: las codificaciones y los análisis de calidad, el análisis del vídeo original y la codificación de prueba con la que «Crea serie» (Crear serie) elige los bitrates.

La cola no sabe qué hacen los trabajos: cuando uno llega al frente pide a [`JobFactory`](/CodecLab/es/jobfactory/) que lo prepare, lo ejecuta y pasa al siguiente. Se ocupa de lo que vale para todos: pausa y reanudación, cancelación de un trabajo o de todos, y un cronómetro que excluye las pausas, para que los tiempos de codificación sigan siendo comparables.

## Propiedades

### <a id="current" href="#current">`current`</a>

```swift
private(set) var current: ActiveJob?
```

El trabajo en curso, si lo hay.

### <a id="pending" href="#pending">`pending`</a>

```swift
private(set) var pending: [QueuedJob] = []
```

Los trabajos en espera, en orden.

### <a id="currentoutputurl" href="#currentoutputurl">`currentOutputURL`</a>

```swift
private(set) var currentOutputURL: URL?
```

El archivo que el trabajo en curso debe producir, si es una codificación.

### <a id="finishedcount" href="#finishedcount">`finishedCount`</a>

```swift
private(set) var finishedCount = 0
```

Trabajos terminados desde que la cola empezó a trabajar: sirve para mostrar «trabajo 3 de 16». Vuelve a cero cuando no queda nada por hacer.

### <a id="prepare" href="#prepare">`prepare`</a>

```swift
@ObservationIgnored var prepare: (QueuedJob) -> PreparedJob? = { _ in nil }
```

Prepara un trabajo que ha llegado al frente de la cola. Devuelve nil si no puede empezar (por ejemplo, un archivo no accesible): el error ya se ha notificado y se pasa al siguiente.

### <a id="onjobfinished" href="#onjobfinished">`onJobFinished`</a>

```swift
@ObservationIgnored var onJobFinished: () -> Void = {}
```

Se llama al final de cada trabajo, tanto si ha tenido éxito como si ha fallado o se ha cancelado.

### <a id="partialfilejournal" href="#partialfilejournal">`partialFileJournal`</a>

```swift
@ObservationIgnored var partialFileJournal: PartialFileJournal?
```

El registro del archivo parcial en escritura, para limpiarlo en el próximo inicio si la app se cierra de forma anómala; `nil` en las pruebas.

### <a id="isbusy" href="#isbusy">`isBusy`</a>

```swift
var isBusy: Bool { get }
```

Verdadero si hay un trabajo en curso o en espera: los nuevos trabajos empiezan después de estos.

### <a id="position" href="#position">`position`</a>

```swift
var position: (current: Int, total: Int)? { get }
```

La posición del trabajo en curso en la cola, por ejemplo 3 de 16; `nil` si la cola está parada.

### <a id="overallprogress" href="#overallprogress">`overallProgress`</a>

```swift
var overallProgress: Double? { get }
```

El progreso total de la cola (0–1): los trabajos terminados más la parte realizada del que está en curso. Cada trabajo cuenta lo mismo, aunque una codificación y un análisis duren tiempos distintos.

## Métodos

### <a id="enqueue(_:)" href="#enqueue(_:)">`enqueue(_:)`</a>

```swift
func enqueue(_ jobs: [QueuedJob])
```

Añade trabajos al final de la cola e inicia el primero, si la cola estaba parada.

#### Parámetros

- `jobs`

  Los trabajos, en el orden en que hay que ejecutarlos.

### <a id="enqueue(_:)-2" href="#enqueue(_:)-2">`enqueue(_:)`</a>

```swift
func enqueue(_ job: QueuedJob)
```

Añade un trabajo al final de la cola y lo inicia, si la cola estaba parada.

#### Parámetros

- `job`

  El trabajo.

### <a id="remove(id:)" href="#remove(id:)">`remove(id:)`</a>

```swift
func remove(id: UUID)
```

Quita un trabajo en espera.

#### Parámetros

- `id`

  El identificador del trabajo en cola.

### <a id="removeall(for:)" href="#removeall(for:)">`removeAll(for:)`</a>

```swift
func removeAll(for subjectIDs: Set<UUID>)
```

Quita todos los trabajos en espera relacionados con los elementos indicados. El trabajo en curso no se toca.

#### Parámetros

- `subjectIDs`

  Experimentos, archivos de la Biblioteca o series.

### <a id="isrunning(_:)" href="#isrunning(_:)">`isRunning(_:)`</a>

```swift
func isRunning(_ subjectID: UUID) -> Bool
```

Verdadero si el trabajo en curso se refiere al elemento.

#### Parámetros

- `subjectID`

  Un experimento, un archivo de la Biblioteca o una serie.

### <a id="haspending(_:for:)" href="#haspending(_:for:)">`hasPending(_:for:)`</a>

```swift
func hasPending(
    _ kind: ActiveJob.Kind,
    for subjectID: UUID
) -> Bool
```

Verdadero si hay un trabajo de este tipo en curso o en cola para el elemento.

#### Parámetros

- `kind`

  El tipo de trabajo.

- `subjectID`

  Un experimento, un archivo de la Biblioteca o una serie.

### <a id="pause()" href="#pause()">`pause()`</a>

```swift
func pause()
```

Pausa el trabajo en curso, si lo permite.

### <a id="resume()" href="#resume()">`resume()`</a>

```swift
func resume()
```

Reanuda el trabajo en pausa.

### <a id="cancel()" href="#cancel()">`cancel()`</a>

```swift
func cancel()
```

Cancela el trabajo en curso; después empieza el siguiente.

### <a id="cancelall()" href="#cancelall()">`cancelAll()`</a>

```swift
func cancelAll()
```

Vacía la cola y después cancela el trabajo en curso: al terminar no empieza nada más.

### <a id="stopbeforetermination()" href="#stopbeforetermination()">`stopBeforeTermination()`</a>

```swift
func stopBeforeTermination()
```

Al cerrar la app, FFmpeg no debe quedarse en ejecución (o suspendido) por su cuenta, y al trabajo no le da tiempo a limpiar: el archivo parcial hay que eliminarlo aquí.

## Véase también

### La cola de trabajos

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

- `class` [`JobFactory`](/CodecLab/es/jobfactory/)

  La preparación de los trabajos de la cola: es la función [`prepare`](/CodecLab/es/jobqueue/#prepare) de la cola.

- `struct` [`SeriesRequest`](/CodecLab/es/seriesrequest/)

  Lo que hace falta para preparar una serie cuando su trabajo llega al frente de la cola.

- `enum` [`OutputNaming`](/CodecLab/es/outputnaming/)

  Los nombres de los archivos producidos por las series.

- `struct` [`PartialFileJournal`](/CodecLab/es/partialfilejournal/)

  El archivo parcial que una codificación está escribiendo, anotado en las preferencias de la app.
