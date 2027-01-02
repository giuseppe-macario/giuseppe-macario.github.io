---
title: "BDRate"
kind: enum
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Services/BDRate.swift#L19-L360"
---

Il BD-rate (Bjøntegaard Delta rate): di quanto bitrate in più o in meno ha bisogno una configurazione rispetto a un'altra per ottenere la stessa qualità.

```swift
enum BDRate
```

## Panoramica

È il numero standard per confrontare due encoder: −30% significa che, a parità di qualità, la configurazione in esame usa il 30% di bitrate in meno del riferimento. CodecLab lo mostra sotto la curva qualità/bitrate, confrontando il software con l'hardware e HEVC con H.264.

Il calcolo approssima il logaritmo del bitrate con un polinomio di terzo grado della qualità e ne fa la media sull'intervallo di qualità comune alle due curve. Quando la qualità si avvicina al massimo (VMAF quasi 100 a più bitrate) il polinomio oscilla e darebbe valori assurdi: in quel caso, riconoscibile perché il polinomio non cresce sempre con la qualità, si usa un'interpolazione a tratti che non può oscillare (PCHIP), come nella versione aggiornata del metodo.

## Proprietà di tipo

### <a id="minimumpointcount" href="#minimumpointcount">`minimumPointCount`</a>

```swift
static let minimumPointCount = 3
```

I punti minimi per curva: con 3 si usa un polinomio di secondo grado.

## Metodi di tipo

### <a id="comparisons(of:)" href="#comparisons(of:)">`comparisons(of:)`</a>

```swift
static func comparisons(of points: [QualityCurvePoint]) -> [Comparison]
```

I confronti significativi tra le curve di un grafico.

- Ogni curva software si confronta con la curva hardware dello stesso codec e profilo (con lo stesso GOP, se c'è): quanto bitrate risparmia il software, cioè quanto si perde con l'hardware.
- Ogni curva HEVC si confronta con la curva H.264 dello stesso tipo di encoder (con lo stesso GOP, se c'è).

Se nessuna coppia corrisponde a queste regole, tutte le curve si confrontano con la prima H.264 nell'ordine delle curve ([`CurveKey`](/CodecLab/it/curvekey/)), o con la prima in assoluto.

Le codifiche con bitrate troppo alto ([`isOffTarget`](/CodecLab/it/qualitycurvepoint/#isofftarget)) non entrano nel calcolo.

#### Parametri

- `points`

  I punti del grafico, di una o più curve.

#### Restituisce

I confronti, nell'ordine delle regole; vuoto se c'è una sola curva.

### <a id="percent(reference:test:)" href="#percent(reference:test:)">`percent(reference:test:)`</a>

```swift
static func percent(
    reference: [Point],
    test: [Point]
) -> Double?
```

Il BD-rate di una curva rispetto a un'altra.

Con 4 o più punti per curva è il metodo classico, con un polinomio di terzo grado; con 3 punti il polinomio è di secondo grado, perché non ce ne sono abbastanza per il terzo.

#### Parametri

- `reference`

  La curva di riferimento.

- `test`

  La curva in esame.

#### Restituisce

La differenza percentuale di bitrate (−30 significa il 30% di bitrate in meno), o `nil` se una curva ha meno di 3 punti o le curve non hanno qualità in comune.

## Struttura <a id="point" href="#point">`Point`</a>

```swift
struct Point
```

Un punto di una curva.

## Proprietà di Point

### <a id="point/bitratekbps" href="#point/bitratekbps">`bitrateKbps`</a>

```swift
let bitrateKbps: Double
```

### <a id="point/quality" href="#point/quality">`quality`</a>

```swift
let quality: Double
```

## Struttura <a id="comparison" href="#comparison">`Comparison`</a>

```swift
struct Comparison
```

Un confronto tra due curve.

## Proprietà di Comparison

### <a id="comparison/series" href="#comparison/series">`series`</a>

```swift
let series: CurveKey
```

La curva in esame.

### <a id="comparison/reference" href="#comparison/reference">`reference`</a>

```swift
let reference: CurveKey
```

La curva di riferimento.

### <a id="comparison/seriesname" href="#comparison/seriesname">`seriesName`</a>

```swift
let seriesName: String
```

Il nome della curva in esame, come nei grafici.

### <a id="comparison/referencename" href="#comparison/referencename">`referenceName`</a>

```swift
let referenceName: String
```

Il nome della curva di riferimento.

### <a id="comparison/percent" href="#comparison/percent">`percent`</a>

```swift
let percent: Double?
```

Il BD-rate; `nil` se non è calcolabile.

### <a id="comparison/reason" href="#comparison/reason">`reason`</a>

```swift
let reason: String?
```

Perché il BD-rate non è calcolabile, per esempio "meno di 3 codifiche, escluse quelle con bitrate troppo alto"; `nil` se lo è.

## Struttura <a id="monotonecurve" href="#monotonecurve">`MonotoneCurve`</a>

```swift
struct MonotoneCurve
```

Una curva ln(bitrate) in funzione della qualità, interpolata a tratti con cubiche di Hermite monotone (metodo di Fritsch e Carlson, detto PCHIP): passa per tutti i punti e, tra due punti, non sale né scende oltre i loro valori, quindi non oscilla.

## Inizializzatori di MonotoneCurve

### <a id="monotonecurve/init(points:)" href="#monotonecurve/init(points:)">`init(points:)`</a>

```swift
init?(points: [Point])
```

#### Parametri

- `points`

  I punti della curva (almeno 2, con qualità tutte diverse).

#### Restituisce

`nil` se i punti sono meno di 2 o due punti hanno la stessa qualità.

## Metodi di MonotoneCurve

### <a id="monotonecurve/value(at:)" href="#monotonecurve/value(at:)">`value(at:)`</a>

```swift
func value(at quality: Double) -> Double
```

ln(bitrate) alla qualità indicata (entro l'intervallo dei punti).

### <a id="monotonecurve/integral(from:to:)" href="#monotonecurve/integral(from:to:)">`integral(from:to:)`</a>

```swift
func integral(
    from low: Double,
    to high: Double
) -> Double
```

L'integrale tra due qualità, con la regola di Simpson su 2000 intervalli: più che sufficiente per una curva così regolare.

## Vedi anche

### Curve, BD-rate e relazione

- `struct` [`QualityCurvePoint`](/CodecLab/it/qualitycurvepoint/)

  Un punto della curva qualità/bitrate: una codifica analizzata, con il suo bitrate effettivo e il valore della metrica scelta.

- `struct` [`QualityCurveGroup`](/CodecLab/it/qualitycurvegroup/)

  Le analisi di uno stesso video originale e dello stesso spezzone, con i punti delle loro curve.

- `enum` [`QualityCurveGroupBuilder`](/CodecLab/it/qualitycurvegroupbuilder/)

  La costruzione dei gruppi di curve a partire dalle analisi salvate: raggruppa le analisi per video e spezzone e, per ogni esperimento, usa l'analisi più recente.

- `enum` [`QualityCurveMetric`](/CodecLab/it/qualitycurvemetric/)

  La metrica sull'asse verticale della curva qualità/bitrate: VMAF medio, PSNR medio della luminanza o SSIM medio.

- `enum` [`QualityInsights`](/CodecLab/it/qualityinsights/)

  I due giudizi della relazione sulla qualità, volutamente semplici: la classifica delle configurazioni per VMAF medio e la codifica migliore tra quelle provate.

- `enum` [`ReportBuilder`](/CodecLab/it/reportbuilder/)

  La scrittura della relazione a partire dai dati salvati: tutto il testo è composto da CodecLab con i valori misurati.

- `struct` [`AnalysisReport`](/CodecLab/it/analysisreport/)

  La relazione su un file originale: il riassunto, in italiano, di tutto il lavoro fatto su quel file.

- `struct` [`ReportSection`](/CodecLab/it/reportsection/)

  Una sezione della relazione (File originale, Esperimenti video, Qualità, Audio): paragrafi scritti da CodecLab con i valori misurati e, se serve, una tabella.

- `struct` [`ReportTable`](/CodecLab/it/reporttable/)

  Una tabella della relazione, per esempio il VMAF per bitrate obiettivo, con la sua versione in Markdown.
