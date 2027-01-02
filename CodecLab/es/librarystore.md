---
title: "LibraryStore"
kind: class
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/App/LibraryStore.swift#L12-L132"
---

Los archivos originales de la Biblioteca, guardados en `MediaLibrary.json`.

```swift
@MainActor
@Observable
final class LibraryStore
```

## Descripción general

Se ocupa de lo que concierne solo a la Biblioteca: añadir un archivo (o reconocerlo si ya está), actualizar un elemento, encontrar la ubicación actual de un archivo mediante su marcador. Los errores se lanzan: es [`AppViewModel`](/CodecLab/es/appviewmodel/) quien los muestra.

## Inicializadores

### <a id="init(directory:)" href="#init(directory:)">`init(directory:)`</a>

```swift
init(directory: URL)
```

Crea la Biblioteca, vacía: el contenido se lee con [`load()`](/CodecLab/es/librarystore/#load%28%29).

#### Parámetros

- `directory`

  La carpeta de datos.

## Propiedades

### <a id="items" href="#items">`items`</a>

```swift
private(set) var items: [MediaLibraryItem] = []
```

Los archivos de la Biblioteca, del más reciente al más antiguo.

### <a id="store" href="#store">`store`</a>

```swift
let store: JSONStore<MediaLibraryItem>
```

El archivo de la Biblioteca; también lo usa [`ExperimentRecords`](/CodecLab/es/experimentrecords/) para guardarlo junto con los experimentos.

## Métodos

### <a id="load()" href="#load()">`load()`</a>

```swift
func load() -> String?
```

Lee la Biblioteca guardada.

#### Devuelve

Un aviso que hay que mostrar, si algo no se ha leído.

### <a id="item(_:)" href="#item(_:)">`item(_:)`</a>

```swift
func item(_ id: UUID?) -> MediaLibraryItem?
```

El elemento con el identificador indicado.

### <a id="save(_:)" href="#save(_:)">`save(_:)`</a>

```swift
func save(_ updated: [MediaLibraryItem]) throws
```

Guarda una nueva lista y, si el guardado tiene éxito, la adopta.

### <a id="adopt(_:)" href="#adopt(_:)">`adopt(_:)`</a>

```swift
func adopt(_ saved: [MediaLibraryItem])
```

Adopta una lista ya guardada (por una transacción sobre varios almacenes).

### <a id="update(_:_:)" href="#update(_:_:)">`update(_:_:)`</a>

```swift
func update(
    _ id: UUID,
    _ change: (inout MediaLibraryItem) -> Void
) throws
```

Modifica un elemento y guarda. Si el elemento ya no existe, no hace nada.

### <a id="add(_:document:)" href="#add(_:document:)">`add(_:document:)`</a>

```swift
func add(
    _ url: URL,
    document: FFprobeDocument
) throws -> UUID
```

Añade un archivo a la Biblioteca, si aún no está.

Si ya está, completa los datos del vídeo y la duración que no se leyeron al importarlo (por ejemplo, con una velocidad de fotogramas desconocida o con una versión anterior de la app).

#### Parámetros

- `url`

  El archivo.

- `document`

  La información leída por FFprobe.

#### Devuelve

El identificador del elemento, nuevo o existente.

### <a id="url(for:)" href="#url(for:)">`url(for:)`</a>

```swift
func url(for id: UUID) throws -> URL
```

La ubicación actual de un archivo de la Biblioteca; guarda el marcador actualizado, si macOS ha dado uno nuevo.

#### Errores

[`MediaLibraryError`](/CodecLab/es/medialibraryerror/) si el elemento ya no existe o el archivo no es accesible.

### <a id="reachableurls()" href="#reachableurls()">`reachableURLs()`</a>

```swift
func reachableURLs() -> [URL]
```

Las ubicaciones actuales de todos los archivos accesibles de la Biblioteca, sin montar discos.

## Véase también

### La app y su estado

- `struct` [`CodecLabApp`](/CodecLab/es/codeclabapp/)

  El punto de entrada de CodecLab: abre la ventana principal y, a petición, las ventanas de los gráficos ampliados.

- `struct` [`ContentView`](/CodecLab/es/contentview/)

  La ventana principal: a la izquierda la barra lateral con las secciones, a la derecha la sección elegida.

- `enum` [`ContentSection`](/CodecLab/es/contentsection/)

  Las secciones de la barra lateral, en el orden en que se trabaja.

- `class` [`AppViewModel`](/CodecLab/es/appviewmodel/)

  El punto de encuentro entre la interfaz y el resto de la app.

- `class` [`ToolStatus`](/CodecLab/es/toolstatus/)

  Lo que hay en el Mac: las versiones de FFmpeg y FFprobe y los componentes que CodecLab necesita.

- `class` [`ExperimentRecords`](/CodecLab/es/experimentrecords/)

  Los experimentos y sus resultados, guardados en `EncodingExperiments.json`, `QualityAnalysis.json` y `AudioExperiments.json`, más los valores por fotograma ([`FrameDataStore`](/CodecLab/es/framedatastore/)).
