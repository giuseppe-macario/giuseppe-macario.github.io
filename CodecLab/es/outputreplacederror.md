---
title: "OutputReplacedError"
kind: struct
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Services/EncodingService.swift#L25-L34"
---

Un error ocurrido después de que el archivo producido ya se hubiera puesto en el destino, en lugar del archivo que había, si lo había.

```swift
nonisolated struct OutputReplacedError: LocalizedError
```

## Descripción general

Si el destino era el archivo ya producido por el experimento, ese archivo ya no existe: quien recibe este error no debe dejarle al experimento las medidas y los análisis del archivo anterior.

## Propiedades

### <a id="filename" href="#filename">`fileName`</a>

```swift
let fileName: String
```

El nombre del archivo sustituido.

### <a id="underlying" href="#underlying">`underlying`</a>

```swift
let underlying: Error
```

El error que ha interrumpido el trabajo.

### <a id="errordescription" href="#errordescription">`errorDescription`</a>

```swift
var errorDescription: String? { get }
```
