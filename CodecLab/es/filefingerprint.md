---
title: "FileFingerprint"
kind: struct
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Models/FFprobeModels.swift#L361-L375"
---

La huella de un archivo: tamaño y fecha de modificación.

```swift
struct FileFingerprint: Codable, Equatable, Sendable
```

## Descripción general

Si cambia cualquiera de las dos, el archivo ya no es el analizado. Es una comprobación rápida, que no exige volver a leer el archivo.

## Inicializadores

### <a id="init(of:)" href="#init(of:)">`init(of:)`</a>

```swift
init(of url: URL)
```

Lee la huella de un archivo.

#### Parámetros

- `url`

  El archivo. Si no es legible, ambos valores son `nil`.

## Propiedades

### <a id="sizebytes" href="#sizebytes">`sizeBytes`</a>

```swift
let sizeBytes: Int64?
```

El tamaño, en bytes.

### <a id="modificationdate" href="#modificationdate">`modificationDate`</a>

```swift
let modificationDate: Date?
```

La fecha de la última modificación.

## Véase también

### Análisis del vídeo original

- `struct` [`SourceAnalysisResult`](/CodecLab/es/sourceanalysisresult/)

  El examen de los fotogramas del archivo original: cuántos I, P y B contiene y su secuencia.

- `enum` [`ComplexityProbe`](/CodecLab/es/complexityprobe/)

  La codificación de prueba que mide lo difícil que es comprimir un vídeo, para elegir los bitrates de «Crea serie» (Crear serie).

- `struct` [`ComplexityMeasurement`](/CodecLab/es/complexitymeasurement/)

  El resultado de la codificación de prueba sobre todo el archivo original, mostrado en la Biblioteca.
