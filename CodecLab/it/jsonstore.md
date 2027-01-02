---
title: "JSONStore"
kind: class
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Services/JSONStore.swift#L35-L220"
---

Un elenco di elementi salvato in un file JSON: è il modo in cui CodecLab conserva i dati tra un avvio e l'altro.

```swift
final class JSONStore<Element: Codable>
```

## Panoramica

Libreria, esperimenti video e audio e analisi hanno ciascuno il proprio file, nella cartella Application Support. Ogni salvataggio riscrive il file per intero, in modo atomico: se l'app si chiude a metà, resta la versione precedente. I valori per fotogramma, che sono la parte pesante, stanno in file a parte (vedi [`FrameDataStore`](/CodecLab/it/framedatastore/)), così questi file restano piccoli.

Il file contiene il numero di versione del formato ([`currentSchemaVersion`](/CodecLab/it/jsonstore/#currentschemaversion)):

```json
{ "schemaVersion": 2, "items": [ … ] }
```

I file delle versioni precedenti (un semplice elenco, versione 1) si leggono ancora.

La lettura è tollerante: se alcuni elementi non sono leggibili, gli altri vengono caricati e una copia intatta del file viene messa da parte, così nulla va perso. Un file del tutto illeggibile viene messo da parte e si riparte da un elenco vuoto. Un file scritto da una versione più recente di CodecLab si legge, ma non viene sovrascritto.

## Inizializzatori

### <a id="init(filename:directory:)" href="#init(filename:directory:)">`init(fileName:directory:)`</a>

```swift
init(
    fileName: String,
    directory: URL = StorageLocation.defaultDirectory
)
```

Crea un archivio; il file viene letto solo da [`load()`](/CodecLab/it/jsonstore/#load%28%29) o [`loadReport()`](/CodecLab/it/jsonstore/#loadreport%28%29).

#### Parametri

- `fileName`

  Il nome del file.

- `directory`

  La cartella del file: ~/Library/Application Support/CodecLab, o un'altra per i test.

## Proprietà

### <a id="filename" href="#filename">`fileName`</a>

```swift
let fileName: String
```

Il nome del file, per esempio "EncodingExperiments.json".

### <a id="directory" href="#directory">`directory`</a>

```swift
let directory: URL
```

La cartella del file.

### <a id="isreadonly" href="#isreadonly">`isReadOnly`</a>

```swift
private(set) var isReadOnly = false
```

Vero se il file non va sovrascritto: illeggibile e impossibile da mettere da parte, oppure scritto da una versione più recente dell'app.

## Proprietà di tipo

### <a id="currentschemaversion" href="#currentschemaversion">`currentSchemaVersion`</a>

```swift
static var currentSchemaVersion: Int { get }
```

La versione del formato scritta da questa versione dell'app.

## Metodi

### <a id="load()" href="#load()">`load()`</a>

```swift
func load() throws -> [Element]
```

Legge gli elementi salvati.

#### Restituisce

Gli elementi leggibili, o un elenco vuoto se il file non esiste.

#### Errori

[`AppError`](/CodecLab/it/apperror/) se il file non è leggibile affatto (in questo caso viene messo da parte).

### <a id="loadreport()" href="#loadreport()">`loadReport()`</a>

```swift
func loadReport() throws -> LoadReport
```

Legge gli elementi salvati, con la versione del formato e gli eventuali problemi.

#### Restituisce

Gli elementi leggibili e che cosa non è andato come previsto.

#### Errori

[`AppError`](/CodecLab/it/apperror/) se il file non è leggibile affatto (in questo caso viene messo da parte).

### <a id="preventsaving()" href="#preventsaving()">`preventSaving()`</a>

```swift
func preventSaving()
```

Impedisce di sovrascrivere il file da qui in poi, per esempio quando la sua conversione da un formato precedente non è riuscita e un salvataggio ne perderebbe una parte.

### <a id="save(_:)" href="#save(_:)">`save(_:)`</a>

```swift
func save(_ elements: [Element]) throws
```

Salva gli elementi, creando la cartella se serve.

#### Parametri

- `elements`

  L'elenco completo da salvare.

#### Errori

Un errore se la scrittura non riesce, o [`AppError`](/CodecLab/it/apperror/) se il file non va sovrascritto.

## Struttura <a id="loadreport" href="#loadreport">`LoadReport`</a>

```swift
struct LoadReport
```

Il risultato di una lettura.

## Proprietà di LoadReport

### <a id="loadreport/elements" href="#loadreport/elements">`elements`</a>

```swift
var elements: [Element]
```

Gli elementi letti.

### <a id="loadreport/schemaversion" href="#loadreport/schemaversion">`schemaVersion`</a>

```swift
var schemaVersion: Int
```

La versione del formato del file letto (1 per i file senza numero di versione).

### <a id="loadreport/warning" href="#loadreport/warning">`warning`</a>

```swift
var warning: String?
```

Che cosa non è andato come previsto, da mostrare all'utente; `nil` se la lettura è completa.

### <a id="loadreport/data" href="#loadreport/data">`data`</a>

```swift
var data: Data?
```

Il contenuto del file, per le conversioni dai formati precedenti; `nil` se il file non c'era.

## Vedi anche

### Salvataggio

- `struct` [`PersistenceTransaction`](/CodecLab/it/persistencetransaction/)

  Più salvataggi che riescono tutti o nessuno: se uno fallisce, quelli già fatti vengono annullati riscrivendo il contenuto precedente.

- `class` [`FrameDataStore`](/CodecLab/it/framedatastore/)

  I valori di ogni fotogramma, in file separati dagli elenchi principali.

- `enum` [`StorageLocation`](/CodecLab/it/storagelocation/)

  Dove CodecLab conserva i propri dati.
