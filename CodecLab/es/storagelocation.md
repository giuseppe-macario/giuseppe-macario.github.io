---
title: "StorageLocation"
kind: enum
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Services/JSONStore.swift#L9-L14"
---

Dónde conserva CodecLab sus datos.

```swift
enum StorageLocation
```

## Propiedades de tipo

### <a id="defaultdirectory" href="#defaultdirectory">`defaultDirectory`</a>

```swift
static var defaultDirectory: URL { get }
```

La carpeta de datos: ~/Library/Application Support/CodecLab.

## Véase también

### Guardado

- `class` [`JSONStore`](/CodecLab/es/jsonstore/)

  Una lista de elementos guardada en un archivo JSON: es la manera en que CodecLab conserva los datos entre un inicio y otro.

- `struct` [`PersistenceTransaction`](/CodecLab/es/persistencetransaction/)

  Varios guardados que tienen éxito todos o ninguno: si uno falla, los ya hechos se deshacen reescribiendo el contenido anterior.

- `class` [`FrameDataStore`](/CodecLab/es/framedatastore/)

  Los valores de cada fotograma, en archivos separados de las listas principales.
