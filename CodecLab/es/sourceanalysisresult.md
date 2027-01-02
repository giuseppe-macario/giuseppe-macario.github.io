---
title: "SourceAnalysisResult"
kind: struct
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Models/FFprobeModels.swift#L348-L355"
---

El examen de los fotogramas del archivo original: cuántos I, P y B contiene y su secuencia.

```swift
struct SourceAnalysisResult: Codable, Sendable
```

## Descripción general

Se inicia desde la Biblioteca y se guarda junto con la huella del archivo ([`FileFingerprint`](/CodecLab/es/filefingerprint/)): si el archivo cambia, el resultado deja de mostrarse, porque ya no lo describiría.

## Propiedades

### <a id="frametypes" href="#frametypes">`frameTypes`</a>

```swift
let frameTypes: VideoFrameTypeSummary
```

Cuántos fotogramas de cada tipo contiene el vídeo.

### <a id="analyzedat" href="#analyzedat">`analyzedAt`</a>

```swift
let analyzedAt: Date
```

La fecha del examen.

### <a id="file" href="#file">`file`</a>

```swift
let file: FileFingerprint
```

La huella del archivo en el momento del examen.

## Véase también

### Análisis del vídeo original

- `enum` [`ComplexityProbe`](/CodecLab/es/complexityprobe/)

  La codificación de prueba que mide lo difícil que es comprimir un vídeo, para elegir los bitrates de «Crea serie» (Crear serie).

- `struct` [`ComplexityMeasurement`](/CodecLab/es/complexitymeasurement/)

  El resultado de la codificación de prueba sobre todo el archivo original, mostrado en la Biblioteca.

- `struct` [`FileFingerprint`](/CodecLab/es/filefingerprint/)

  La huella de un archivo: tamaño y fecha de modificación.
