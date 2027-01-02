---
title: "ComplexityMeasurement"
kind: struct
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Services/ComplexityProbe.swift#L116-L125"
---

Il risultato della codifica di prova sull'intero file originale, mostrato nella Libreria.

```swift
struct ComplexityMeasurement: Codable, Sendable
```

## Panoramica

Si ottiene dal pulsante della Libreria o da «Crea serie» senza spezzone, e viene salvato insieme all'impronta del file ([`FileFingerprint`](/CodecLab/it/filefingerprint/)): se il file cambia, il risultato non viene più mostrato.

## Proprietà

### <a id="referencekbps" href="#referencekbps">`referenceKbps`</a>

```swift
let referenceKbps: Double
```

Il bitrate della codifica di prova (x264, CRF 23), in kb/s.

### <a id="issampled" href="#issampled">`isSampled`</a>

```swift
let isSampled: Bool
```

Vero se la prova è stata fatta su tre campioni invece che sull'intero video.

### <a id="measuredat" href="#measuredat">`measuredAt`</a>

```swift
let measuredAt: Date
```

La data della misura.

### <a id="file" href="#file">`file`</a>

```swift
let file: FileFingerprint
```

L'impronta del file al momento della misura.

## Vedi anche

### Analisi del video originale

- `struct` [`SourceAnalysisResult`](/CodecLab/it/sourceanalysisresult/)

  La scansione dei fotogrammi del file originale: quanti I, P e B contiene e la loro sequenza.

- `enum` [`ComplexityProbe`](/CodecLab/it/complexityprobe/)

  La codifica di prova che misura quanto è difficile comprimere un video, per scegliere i bitrate di «Crea serie».

- `struct` [`FileFingerprint`](/CodecLab/it/filefingerprint/)

  L'impronta di un file: dimensione e data di modifica.
