---
title: "ComplexityMeasurement"
kind: struct
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Services/ComplexityProbe.swift#L116-L125"
---

El resultado de la codificación de prueba sobre todo el archivo original, mostrado en la Biblioteca.

```swift
struct ComplexityMeasurement: Codable, Sendable
```

## Descripción general

Se obtiene con el botón de la Biblioteca o con «Crea serie» (Crear serie) sin fragmento, y se guarda junto con la huella del archivo ([`FileFingerprint`](/CodecLab/es/filefingerprint/)): si el archivo cambia, el resultado deja de mostrarse.

## Propiedades

### <a id="referencekbps" href="#referencekbps">`referenceKbps`</a>

```swift
let referenceKbps: Double
```

El bitrate de la codificación de prueba (x264, CRF 23), en kb/s.

### <a id="issampled" href="#issampled">`isSampled`</a>

```swift
let isSampled: Bool
```

Verdadero si la prueba se ha hecho con tres muestras en lugar de con todo el vídeo.

### <a id="measuredat" href="#measuredat">`measuredAt`</a>

```swift
let measuredAt: Date
```

La fecha de la medición.

### <a id="file" href="#file">`file`</a>

```swift
let file: FileFingerprint
```

La huella del archivo en el momento de la medición.

## Véase también

### Análisis del vídeo original

- `struct` [`SourceAnalysisResult`](/CodecLab/es/sourceanalysisresult/)

  El examen de los fotogramas del archivo original: cuántos I, P y B contiene y su secuencia.

- `enum` [`ComplexityProbe`](/CodecLab/es/complexityprobe/)

  La codificación de prueba que mide lo difícil que es comprimir un vídeo, para elegir los bitrates de «Crea serie» (Crear serie).

- `struct` [`FileFingerprint`](/CodecLab/es/filefingerprint/)

  La huella de un archivo: tamaño y fecha de modificación.
