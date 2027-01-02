---
title: "FileFingerprint"
kind: struct
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Models/FFprobeModels.swift#L361-L375"
---

L'impronta di un file: dimensione e data di modifica.

```swift
struct FileFingerprint: Codable, Equatable, Sendable
```

## Panoramica

Se una delle due cambia, il file non è più quello analizzato. È un controllo rapido, che non richiede di rileggere il file.

## Inizializzatori

### <a id="init(of:)" href="#init(of:)">`init(of:)`</a>

```swift
init(of url: URL)
```

Legge l'impronta di un file.

#### Parametri

- `url`

  Il file. Se non è leggibile, entrambi i valori sono `nil`.

## Proprietà

### <a id="sizebytes" href="#sizebytes">`sizeBytes`</a>

```swift
let sizeBytes: Int64?
```

La dimensione, in byte.

### <a id="modificationdate" href="#modificationdate">`modificationDate`</a>

```swift
let modificationDate: Date?
```

La data dell'ultima modifica.

## Vedi anche

### Analisi del video originale

- `struct` [`SourceAnalysisResult`](/CodecLab/it/sourceanalysisresult/)

  La scansione dei fotogrammi del file originale: quanti I, P e B contiene e la loro sequenza.

- `enum` [`ComplexityProbe`](/CodecLab/it/complexityprobe/)

  La codifica di prova che misura quanto è difficile comprimere un video, per scegliere i bitrate di «Crea serie».

- `struct` [`ComplexityMeasurement`](/CodecLab/it/complexitymeasurement/)

  Il risultato della codifica di prova sull'intero file originale, mostrato nella Libreria.
