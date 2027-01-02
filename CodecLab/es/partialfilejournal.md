---
title: "PartialFileJournal"
kind: struct
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/App/JobQueue.swift#L402-L446"
---

El archivo parcial que una codificación está escribiendo, anotado en las preferencias de la app.

```swift
struct PartialFileJournal
```

## Descripción general

Si la app se cierra normalmente, la cola elimina el archivo parcial por sí sola. Si en cambio termina de forma anómala (un fallo, un apagado forzado), el archivo oculto `.nome.mp4.partial` se quedaría en la carpeta del usuario: en el próximo inicio [`removeLeftover()`](/CodecLab/es/partialfilejournal/#removeleftover%28%29) lo encuentra aquí y lo elimina.

## Inicializadores

### <a id="init(defaults:)" href="#init(defaults:)">`init(defaults:)`</a>

```swift
init(defaults: UserDefaults = .standard)
```

Crea el registro.

#### Parámetros

- `defaults`

  Las preferencias en las que anotarlo; en las pruebas, un almacén aparte.

## Métodos

### <a id="record(_:)" href="#record(_:)">`record(_:)`</a>

```swift
func record(_ url: URL?)
```

Anota el archivo parcial del trabajo que empieza (o nada, si el trabajo no tiene).

### <a id="clear()" href="#clear()">`clear()`</a>

```swift
func clear()
```

Borra la anotación: el trabajo ha terminado y el archivo parcial ya se ha gestionado.

### <a id="removeleftover()" href="#removeleftover()">`removeLeftover()`</a>

```swift
@discardableResult
func removeLeftover() -> URL?
```

Elimina el archivo parcial que quedó de una ejecución interrumpida, si lo hay, y borra la anotación.

#### Devuelve

El archivo eliminado, si lo había.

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

- `class` [`JobFactory`](/CodecLab/es/jobfactory/)

  La preparación de los trabajos de la cola: es la función [`prepare`](/CodecLab/es/jobqueue/#prepare) de la cola.

- `struct` [`SeriesRequest`](/CodecLab/es/seriesrequest/)

  Lo que hace falta para preparar una serie cuando su trabajo llega al frente de la cola.

- `enum` [`OutputNaming`](/CodecLab/es/outputnaming/)

  Los nombres de los archivos producidos por las series.
