---
title: "ExperimentSearch"
kind: enum
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Services/ExperimentSearch.swift#L142-L641"
---

La ricerca a parole di Cerca codifiche: trasforma una frase come «HEVC via hardware su Sintel con VMAF sopra 90» in un filtro ([`ExperimentSearchFilter`](/CodecLab/it/experimentsearchfilter/)).

```swift
enum ExperimentSearch
```

## Panoramica

La frase la interpreta il codice, con un vocabolario piccolo e chiuso: nomi dei video, codec, encoder, bitrate in kb/s o Mb/s, VMAF medio e minimo, e le parole che indicano il verso («sopra», «sotto», «tra … e …»). Se nella frase resta anche una sola parola sconosciuta, la frase non viene usata a metà: Apple Intelligence, se disponibile, la riscrive con il vocabolario di CodecLab, la riscrittura viene mostrata all'utente e il codice la interpreta come qualsiasi altra frase. Nessun numero dei risultati passa dal modello linguistico.

## Proprietà di tipo

### <a id="isappleintelligenceavailable" href="#isappleintelligenceavailable">`isAppleIntelligenceAvailable`</a>

```swift
static var isAppleIntelligenceAvailable: Bool { get }
```

Vero se Apple Intelligence è disponibile su questo Mac.

### <a id="languagemodeldetail" href="#languagemodeldetail">`languageModelDetail`</a>

```swift
static var languageModelDetail: String { get }
```

Le caratteristiche del modello, chieste a Foundation Models, per la sezione Sistema: per esempio "Foundation Models · contesto di 8192 token · 16 lingue, italiano compreso · macOS 27.2.1".

Il modello non dichiara un numero di versione: è quello incluso in macOS, di cui si indica la versione.

### <a id="unavailablereason" href="#unavailablereason">`unavailableReason`</a>

```swift
static var unavailableReason: String { get }
```

Il motivo per cui Apple Intelligence non è disponibile, da mostrare all'utente.

## Metodi di tipo

### <a id="interpret(_:sourcenames:)" href="#interpret(_:sourcenames:)">`interpret(_:sourceNames:)`</a>

```swift
static func interpret(
    _ query: String,
    sourceNames: [String]
) -> Interpretation
```

Interpreta una frase con il vocabolario di CodecLab.

#### Parametri

- `query`

  La frase dell'utente.

- `sourceNames`

  I nomi dei video originali della Libreria.

#### Restituisce

Il filtro e le parole non riconosciute.

### <a id="reconciled(_:query:sourcenames:)" href="#reconciled(_:query:sourcenames:)">`reconciled(_:query:sourceNames:)`</a>

```swift
static func reconciled(
    _ rewritten: ExperimentSearchFilter,
    query: String,
    sourceNames: [String]
) -> ExperimentSearchFilter
```

Il filtro finale di una ricerca riformulata da Apple Intelligence, corretto dal codice.

Il modello a volte aggiunge condizioni non chieste (per esempio un codec copiato dallo schema di un esempio del prompt) e a volte ne dimentica (per esempio "hardware"). Due correzioni, che non dipendono dal modello, riguardano video, codec e tipo di encoder:

- una condizione resta solo se nella frase c'è una parola che la nomina, anche con un errore di battitura;
- una condizione che il codice ha riconosciuto nella frase, e che il modello ha omesso, viene rimessa; ma non se la frase contiene una negazione, perché "non hardware" non vuol dire "hardware".

Le condizioni sui numeri (bitrate e VMAF) restano quelle della riformulazione: il prompt chiede di tradurre in numeri anche espressioni come "due mega" o "buona qualità".

#### Parametri

- `rewritten`

  Il filtro ricavato dalla riformulazione.

- `query`

  La frase scritta dall'utente.

- `sourceNames`

  I nomi dei video originali della Libreria.

#### Restituisce

Il filtro da usare.

### <a id="phrase(for:sourcenames:)" href="#phrase(for:sourcenames:)">`phrase(for:sourceNames:)`</a>

```swift
static func phrase(
    for filter: ExperimentSearchFilter,
    sourceNames: [String]
) -> String
```

Il filtro scritto come frase della ricerca, per esempio "HEVC hardware su Sintel sotto 1 Mb/s": è la frase mostrata dopo una riformulazione, e corrisponde sempre alle etichette.

Rileggendola con [`interpret(_:sourceNames:)`](/CodecLab/it/experimentsearch/#interpret%28_:sourcenames:%29) si ottiene lo stesso filtro.

#### Parametri

- `filter`

  Il filtro.

- `sourceNames`

  I nomi dei video originali della Libreria, per nominare il video con una sua parola.

### <a id="resembles(_:_:)" href="#resembles(_:_:)">`resembles(_:_:)`</a>

```swift
nonisolated static func resembles(
    _ word: String,
    _ keyword: String
) -> Bool
```

Vero se una parola della frase è la parola chiave, anche con un errore di battitura o con cifre al posto di lettere ("s0ftwar3" per "software").

Le parole chiave brevi o con cifre ("avc", "h264") devono coincidere: con una lettera diversa sarebbero già un'altra parola.

### <a id="normalized(_:)" href="#normalized(_:)">`normalized(_:)`</a>

```swift
static func normalized(_ text: String) -> String
```

La frase in minuscolo, senza accenti e con le espressioni comuni ridotte a una parola: "H.264" → "h264", "H.265" → "hevc", "kb/s" → "kbps", "Mb/s" → "mbps", "1,5" → "1.5", "≥" → "sopra".

### <a id="tokens(of:)" href="#tokens(of:)">`tokens(of:)`</a>

```swift
static func tokens(of text: String) -> [String]
```

Le parole di una frase già normalizzata: lettere e cifre, e i numeri con il punto decimale.

### <a id="identifyingword(of:among:)" href="#identifyingword(of:among:)">`identifyingWord(of:among:)`</a>

```swift
static func identifyingWord(
    of sourceName: String,
    among sourceNames: [String]
) -> String?
```

La parola con cui si può nominare un video nella ricerca, per esempio "Sintel" per "sintel_1080p.mov"; `nil` se il nome non ha parole che lo distinguano dagli altri video.

### <a id="rewrite(_:sourcenames:)" href="#rewrite(_:sourcenames:)">`rewrite(_:sourceNames:)`</a>

```swift
static func rewrite(
    _ query: String,
    sourceNames: [String]
) async throws -> String
```

Fa riscrivere ad Apple Intelligence una frase con il vocabolario di CodecLab.

Il modello restituisce solo una frase, che poi il codice interpreta e che viene mostrata all'utente: un errore è visibile e non entra mai nei numeri.

#### Parametri

- `query`

  La frase dell'utente.

- `sourceNames`

  I nomi dei video originali della Libreria.

#### Restituisce

La frase riscritta, su una riga.

## Struttura <a id="interpretation" href="#interpretation">`Interpretation`</a>

```swift
struct Interpretation: Equatable
```

Il risultato dell'interpretazione di una frase.

## Proprietà di Interpretation

### <a id="interpretation/filter" href="#interpretation/filter">`filter`</a>

```swift
var filter = ExperimentSearchFilter()
```

Il filtro ricavato dalle parole riconosciute.

### <a id="interpretation/unknownwords" href="#interpretation/unknownwords">`unknownWords`</a>

```swift
var unknownWords: [String] = []
```

Le parole che il codice non ha riconosciuto, nell'ordine della frase.

### <a id="interpretation/iscomplete" href="#interpretation/iscomplete">`isComplete`</a>

```swift
var isComplete: Bool { get }
```

Vero se ogni parola della frase è stata riconosciuta.

## Vedi anche

### Ricerca

- `struct` [`ExperimentSearchFilter`](/CodecLab/it/experimentsearchfilter/)

  Il filtro di Cerca codifiche: le condizioni che una codifica deve soddisfare per comparire tra i risultati.
