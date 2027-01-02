---
title: "FrameDataStore"
kind: class
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Services/FrameDataStore.swift#L18-L104"
---

I valori di ogni fotogramma, in file separati dagli elenchi principali.

```swift
final class FrameDataStore
```

## Panoramica

Un video di dieci minuti ha decine di migliaia di fotogrammi: tenere i loro valori negli elenchi delle analisi e degli esperimenti li renderebbe enormi, da leggere tutti all'avvio e da riscrivere a ogni modifica. Qui invece ogni analisi e ogni codifica hanno il proprio file, nella cartella `FrameData` dei dati di CodecLab:

- `analysis-<id>.json`: VMAF, dimensioni e tipi dei fotogrammi di un'analisi ([`AnalysisFrameData`](/CodecLab/it/analysisframedata/));
- `encoding-<id>.json`: il QP di ogni fotogramma della codifica software di un esperimento.

La lettura avviene fuori dal thread principale.

## Inizializzatori

### <a id="init(directory:)" href="#init(directory:)">`init(directory:)`</a>

```swift
init(directory: URL = StorageLocation.defaultDirectory)
```

Crea l'archivio.

#### Parametri

- `directory`

  La cartella dei dati di CodecLab; i file stanno nella sua sottocartella `FrameData`.

## Proprietà

### <a id="directory" href="#directory">`directory`</a>

```swift
let directory: URL
```

La cartella dei file.

## Metodi

### <a id="saveanalysisframes(_:for:)" href="#saveanalysisframes(_:for:)">`saveAnalysisFrames(_:for:)`</a>

```swift
func saveAnalysisFrames(
    _ frames: AnalysisFrameData,
    for analysisID: UUID
) throws
```

Salva i valori per fotogramma di un'analisi.

### <a id="savequantization(_:forexperiment:)" href="#savequantization(_:forexperiment:)">`saveQuantization(_:forExperiment:)`</a>

```swift
func saveQuantization(
    _ samples: [FrameQuantizationSample],
    forExperiment experimentID: UUID
) throws
```

Salva il QP per fotogramma della codifica di un esperimento; un elenco vuoto elimina il file.

### <a id="removeanalysisframes(_:)" href="#removeanalysisframes(_:)">`removeAnalysisFrames(_:)`</a>

```swift
func removeAnalysisFrames(_ analysisID: UUID)
```

Elimina i valori per fotogramma di un'analisi. Un file già assente non è un errore.

### <a id="removequantization(forexperiment:)" href="#removequantization(forexperiment:)">`removeQuantization(forExperiment:)`</a>

```swift
func removeQuantization(forExperiment experimentID: UUID)
```

Elimina il QP per fotogramma della codifica di un esperimento. Un file già assente non è un errore.

### <a id="hasanalysisframes(_:)" href="#hasanalysisframes(_:)">`hasAnalysisFrames(_:)`</a>

```swift
func hasAnalysisFrames(_ analysisID: UUID) -> Bool
```

Vero se l'analisi ha i valori per fotogramma salvati.

### <a id="analysisframes(_:)" href="#analysisframes(_:)">`analysisFrames(_:)`</a>

```swift
func analysisFrames(_ analysisID: UUID) async -> AnalysisFrameData?
```

I valori per fotogramma di un'analisi, letti fuori dal thread principale.

#### Restituisce

I valori, o `nil` se il file manca o non è leggibile.

### <a id="quantization(forexperiment:)" href="#quantization(forexperiment:)">`quantization(forExperiment:)`</a>

```swift
func quantization(forExperiment experimentID: UUID) async -> [FrameQuantizationSample]?
```

Il QP per fotogramma della codifica di un esperimento, letto fuori dal thread principale.

#### Restituisce

I campioni, o `nil` se la codifica non li ha (per esempio VideoToolbox).

## Vedi anche

### Salvataggio

- `class` [`JSONStore`](/CodecLab/it/jsonstore/)

  Un elenco di elementi salvato in un file JSON: è il modo in cui CodecLab conserva i dati tra un avvio e l'altro.

- `struct` [`PersistenceTransaction`](/CodecLab/it/persistencetransaction/)

  Più salvataggi che riescono tutti o nessuno: se uno fallisce, quelli già fatti vengono annullati riscrivendo il contenuto precedente.

- `enum` [`StorageLocation`](/CodecLab/it/storagelocation/)

  Dove CodecLab conserva i propri dati.
