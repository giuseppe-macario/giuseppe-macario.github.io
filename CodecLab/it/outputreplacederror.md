---
title: "OutputReplacedError"
kind: struct
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Services/EncodingService.swift#L25-L34"
---

Un errore arrivato dopo che il file prodotto è già stato messo nella destinazione, al posto del file che c'era, se c'era.

```swift
nonisolated struct OutputReplacedError: LocalizedError
```

## Panoramica

Se la destinazione era il file già prodotto dall'esperimento, quel file non c'è più: chi riceve questo errore non deve lasciare all'esperimento le misure e le analisi del file precedente.

## Proprietà

### <a id="filename" href="#filename">`fileName`</a>

```swift
let fileName: String
```

Il nome del file sostituito.

### <a id="underlying" href="#underlying">`underlying`</a>

```swift
let underlying: Error
```

L'errore che ha interrotto il lavoro.

### <a id="errordescription" href="#errordescription">`errorDescription`</a>

```swift
var errorDescription: String? { get }
```
