---
title: "PersistenceTransaction"
kind: struct
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Services/JSONStore.swift#L249-L277"
---

Varios guardados que tienen éxito todos o ninguno: si uno falla, los ya hechos se deshacen reescribiendo el contenido anterior.

```swift
struct PersistenceTransaction
```

## Descripción general

Hace falta cuando una operación afecta a varios archivos, por ejemplo al eliminar un archivo de la Biblioteca con sus experimentos de vídeo, los análisis y los experimentos de audio: no deben quedar datos a medias.

## Métodos

### <a id="save(_:in:previous:)" href="#save(_:in:previous:)">`save(_:in:previous:)`</a>

```swift
mutating func save<Element>(
    _ elements: [Element],
    in store: JSONStore<Element>,
    previous: [Element]
) throws
```

Guarda una lista recordando la anterior, que se reescribe si la transacción falla.

#### Parámetros

- `elements`

  El nuevo contenido.

- `store`

  El almacén.

- `previous`

  El contenido actual, que se restaura en caso de error.

## Métodos de tipo

### <a id="perform(_:)" href="#perform(_:)">`perform(_:)`</a>

```swift
static func perform(_ body: (inout PersistenceTransaction) throws -> Void) throws
```

Ejecuta los guardados descritos por `body`; si uno falla, deshace los ya hechos y relanza el error.

## Véase también

### Guardado

- `class` [`JSONStore`](/CodecLab/es/jsonstore/)

  Una lista de elementos guardada en un archivo JSON: es la manera en que CodecLab conserva los datos entre un inicio y otro.

- `class` [`FrameDataStore`](/CodecLab/es/framedatastore/)

  Los valores de cada fotograma, en archivos separados de las listas principales.

- `enum` [`StorageLocation`](/CodecLab/es/storagelocation/)

  Dónde conserva CodecLab sus datos.
