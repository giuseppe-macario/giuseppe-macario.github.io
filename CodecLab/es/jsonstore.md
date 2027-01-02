---
title: "JSONStore"
kind: class
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Services/JSONStore.swift#L35-L220"
---

Una lista de elementos guardada en un archivo JSON: es la manera en que CodecLab conserva los datos entre un inicio y otro.

```swift
final class JSONStore<Element: Codable>
```

## Descripción general

La Biblioteca, los experimentos de vídeo y audio y los análisis tienen cada uno su propio archivo, en la carpeta Application Support. Cada guardado reescribe el archivo entero, de forma atómica: si la app se cierra a medias, queda la versión anterior. Los valores por fotograma, que son la parte pesada, están en archivos aparte (véase [`FrameDataStore`](/CodecLab/es/framedatastore/)), así estos archivos siguen siendo pequeños.

El archivo contiene el número de versión del formato ([`currentSchemaVersion`](/CodecLab/es/jsonstore/#currentschemaversion)):

```json
{ "schemaVersion": 2, "items": [ … ] }
```

Los archivos de las versiones anteriores (una simple lista, versión 1) todavía se pueden leer.

La lectura es tolerante: si algunos elementos no son legibles, los demás se cargan y se aparta una copia intacta del archivo, así no se pierde nada. Un archivo totalmente ilegible se aparta y se vuelve a empezar con una lista vacía. Un archivo escrito por una versión más reciente de CodecLab se lee, pero no se sobrescribe.

## Inicializadores

### <a id="init(filename:directory:)" href="#init(filename:directory:)">`init(fileName:directory:)`</a>

```swift
init(
    fileName: String,
    directory: URL = StorageLocation.defaultDirectory
)
```

Crea un almacén; el archivo solo lo leen [`load()`](/CodecLab/es/jsonstore/#load%28%29) o [`loadReport()`](/CodecLab/es/jsonstore/#loadreport%28%29).

#### Parámetros

- `fileName`

  El nombre del archivo.

- `directory`

  La carpeta del archivo: ~/Library/Application Support/CodecLab, u otra para las pruebas.

## Propiedades

### <a id="filename" href="#filename">`fileName`</a>

```swift
let fileName: String
```

El nombre del archivo, por ejemplo "EncodingExperiments.json".

### <a id="directory" href="#directory">`directory`</a>

```swift
let directory: URL
```

La carpeta del archivo.

### <a id="isreadonly" href="#isreadonly">`isReadOnly`</a>

```swift
private(set) var isReadOnly = false
```

Verdadero si el archivo no se debe sobrescribir: ilegible e imposible de apartar, o escrito por una versión más reciente de la app.

## Propiedades de tipo

### <a id="currentschemaversion" href="#currentschemaversion">`currentSchemaVersion`</a>

```swift
static var currentSchemaVersion: Int { get }
```

La versión del formato que escribe esta versión de la app.

## Métodos

### <a id="load()" href="#load()">`load()`</a>

```swift
func load() throws -> [Element]
```

Lee los elementos guardados.

#### Devuelve

Los elementos legibles, o una lista vacía si el archivo no existe.

#### Errores

[`AppError`](/CodecLab/es/apperror/) si el archivo no es legible en absoluto (en este caso se aparta).

### <a id="loadreport()" href="#loadreport()">`loadReport()`</a>

```swift
func loadReport() throws -> LoadReport
```

Lee los elementos guardados, con la versión del formato y los posibles problemas.

#### Devuelve

Los elementos legibles y qué no ha ido como estaba previsto.

#### Errores

[`AppError`](/CodecLab/es/apperror/) si el archivo no es legible en absoluto (en este caso se aparta).

### <a id="preventsaving()" href="#preventsaving()">`preventSaving()`</a>

```swift
func preventSaving()
```

Impide sobrescribir el archivo a partir de ahora, por ejemplo cuando su conversión desde un formato anterior ha fallado y un guardado perdería una parte.

### <a id="save(_:)" href="#save(_:)">`save(_:)`</a>

```swift
func save(_ elements: [Element]) throws
```

Guarda los elementos, creando la carpeta si hace falta.

#### Parámetros

- `elements`

  La lista completa que se va a guardar.

#### Errores

Un error si la escritura falla, o [`AppError`](/CodecLab/es/apperror/) si el archivo no se debe sobrescribir.

## Estructura <a id="loadreport" href="#loadreport">`LoadReport`</a>

```swift
struct LoadReport
```

El resultado de una lectura.

## Propiedades de LoadReport

### <a id="loadreport/elements" href="#loadreport/elements">`elements`</a>

```swift
var elements: [Element]
```

Los elementos leídos.

### <a id="loadreport/schemaversion" href="#loadreport/schemaversion">`schemaVersion`</a>

```swift
var schemaVersion: Int
```

La versión del formato del archivo leído (1 para los archivos sin número de versión).

### <a id="loadreport/warning" href="#loadreport/warning">`warning`</a>

```swift
var warning: String?
```

Qué no ha ido como estaba previsto, para mostrarlo al usuario; `nil` si la lectura es completa.

### <a id="loadreport/data" href="#loadreport/data">`data`</a>

```swift
var data: Data?
```

El contenido del archivo, para las conversiones desde formatos anteriores; `nil` si el archivo no existía.

## Véase también

### Guardado

- `struct` [`PersistenceTransaction`](/CodecLab/es/persistencetransaction/)

  Varios guardados que tienen éxito todos o ninguno: si uno falla, los ya hechos se deshacen reescribiendo el contenido anterior.

- `class` [`FrameDataStore`](/CodecLab/es/framedatastore/)

  Los valores de cada fotograma, en archivos separados de las listas principales.

- `enum` [`StorageLocation`](/CodecLab/es/storagelocation/)

  Dónde conserva CodecLab sus datos.
