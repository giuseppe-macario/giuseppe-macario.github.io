---
title: "SourceAnalysisResult"
kind: struct
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Models/FFprobeModels.swift#L348-L355"
---

La scansione dei fotogrammi del file originale: quanti I, P e B contiene e la loro sequenza.

```swift
struct SourceAnalysisResult: Codable, Sendable
```

## Panoramica

Si avvia dalla Libreria e viene salvata insieme all'impronta del file ([`FileFingerprint`](/CodecLab/it/filefingerprint/)): se il file cambia, il risultato non viene più mostrato, perché non lo descriverebbe più.

## Proprietà

### <a id="frametypes" href="#frametypes">`frameTypes`</a>

```swift
let frameTypes: VideoFrameTypeSummary
```

Quanti fotogrammi di ciascun tipo contiene il video.

### <a id="analyzedat" href="#analyzedat">`analyzedAt`</a>

```swift
let analyzedAt: Date
```

La data della scansione.

### <a id="file" href="#file">`file`</a>

```swift
let file: FileFingerprint
```

L'impronta del file al momento della scansione.

## Vedi anche

### Analisi del video originale

- `enum` [`ComplexityProbe`](/CodecLab/it/complexityprobe/)

  La codifica di prova che misura quanto è difficile comprimere un video, per scegliere i bitrate di «Crea serie».

- `struct` [`ComplexityMeasurement`](/CodecLab/it/complexitymeasurement/)

  Il risultato della codifica di prova sull'intero file originale, mostrato nella Libreria.

- `struct` [`FileFingerprint`](/CodecLab/it/filefingerprint/)

  L'impronta di un file: dimensione e data di modifica.
