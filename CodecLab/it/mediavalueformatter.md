---
title: "MediaValueFormatter"
kind: enum
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Views/SharedViews.swift#L455-L511"
---

La scrittura di durate, dimensioni e bitrate nel formato italiano: «1:05», «4,9 MB», «755 kb/s», «1,2 Mb/s».

```swift
nonisolated enum MediaValueFormatter
```

## Panoramica

Le funzioni sono pure, senza stato: si possono usare da qualsiasi contesto.

## Metodi di tipo

### <a id="duration(_:)" href="#duration(_:)">`duration(_:)`</a>

```swift
static func duration(_ seconds: Double) -> String
```

Una durata, per esempio "1:05" o "1:02:05".

#### Parametri

- `seconds`

  La durata, in secondi.

#### Restituisce

Minuti e secondi, con le ore solo se servono; "—" se il valore non è valido.

### <a id="timecode(_:)" href="#timecode(_:)">`timecode(_:)`</a>

```swift
static func timecode(_ seconds: Double) -> String
```

Un istante con i decimi di secondo, per esempio "0:04,3" o "1:12,0".

#### Parametri

- `seconds`

  L'istante, in secondi.

#### Restituisce

Il testo; "—" se il valore non è valido.

### <a id="bytes(_:)" href="#bytes(_:)">`bytes(_:)`</a>

```swift
static func bytes(_ bytes: Int64) -> String
```

Una dimensione di file, per esempio "1,5 MB".

#### Parametri

- `bytes`

  La dimensione, in byte.

#### Restituisce

Il testo, nel formato del Finder.

### <a id="bitrate(_:)" href="#bitrate(_:)">`bitRate(_:)`</a>

```swift
static func bitRate(_ bitsPerSecond: Int64) -> String
```

Un bitrate: "950 kb/s" sotto 1 Mb/s, "1,5 Mb/s" da 1 Mb/s in su.

La soglia si applica dopo l'arrotondamento: 999,6 kb/s diventa "1,0 Mb/s". Il separatore decimale è quello della lingua di sistema.

#### Parametri

- `bitsPerSecond`

  Il bitrate, in bit al secondo.

#### Restituisce

Il testo.

## Vedi anche

### Grafici e componenti condivisi

- `struct` [`QualityCurveChartView`](/CodecLab/it/qualitycurvechartview/)

  La curva qualità/bitrate di un video: una linea per configurazione, un punto per codifica.

- `struct` [`FrameTimelineView`](/CodecLab/it/frametimelineview/)

  I valori di ogni fotogramma lungo il video, in grafici impilati sullo stesso asse: VMAF, QP (solo per le codifiche software) e dimensione dei fotogrammi o bitrate di ogni secondo.

- `struct` [`FrameQuantizationView`](/CodecLab/it/framequantizationview/)

  Il QP delle codifiche software: la media per tipo di fotogramma (I, P, B) e l'elenco completo dei valori, fotogramma per fotogramma.

- `struct` [`FrameComparisonView`](/CodecLab/it/framecomparisonview/)

  Il confronto visivo di un fotogramma: originale e codificato affiancati, per vedere con i propri occhi che cosa misura il VMAF.

- `struct` [`FrameComparison`](/CodecLab/it/framecomparison/)

  Lo stesso fotogramma dell'originale e del video codificato, estratto dai due file e pronto per il confronto, con il suo VMAF.

- `struct` [`FrameDetailsReader`](/CodecLab/it/framedetailsreader/)

  Legge i valori per fotogramma di un'analisi (VMAF, dimensioni, tipi, QP) e li passa al contenuto.

- `struct` [`LogBitrateAxis`](/CodecLab/it/logbitrateaxis/)

  L'asse dei bitrate dei grafici, in scala logaritmica, con valori intermedi leggibili.

- `struct` [`ChartTooltip`](/CodecLab/it/charttooltip/)

  Il riquadro con le informazioni sul punto indicato dal puntatore in un grafico.

- `struct` [`ChartPointerOverlay`](/CodecLab/it/chartpointeroverlay/)

  Un livello trasparente sopra un grafico, che segue il puntatore e i clic.

- `struct` [`EnlargeChartButton`](/CodecLab/it/enlargechartbutton/)

  Il pulsante con le due frecce che apre un grafico in una finestra a parte, più grande.

- `struct` [`QualitySummaryView`](/CodecLab/it/qualitysummaryview/)

  Il riepilogo della qualità nella scheda di un esperimento: le metriche dell'ultima analisi e il collegamento «Vedi analisi» alla sezione Analisi qualità.

- `struct` [`QualityMetricsRow`](/CodecLab/it/qualitymetricsrow/)

  Le tre metriche medie di un'analisi, una accanto all'altra.

- `struct` [`QualityMetricView`](/CodecLab/it/qualitymetricview/)

  Il valore di una metrica di qualità (VMAF, PSNR o SSIM) con il suo titolo, come compare nelle schede.

- `struct` [`MetadataRow`](/CodecLab/it/metadatarow/)

  Una riga «etichetta → valore» delle tabelle di informazioni, per esempio «Chip → Apple M4» in Sistema.

- `struct` [`FlowLayout`](/CodecLab/it/flowlayout/)

  Dispone le viste in righe, andando a capo quando non c'è più spazio, come le parole di un testo.

- `struct` [`ChartWindowView`](/CodecLab/it/chartwindowview/)

  La finestra di un grafico ingrandito, aperta con il pulsante «Ingrandisci» (o con un clic sulla curva) in Analisi qualità.

- `enum` [`ChartWindowRequest`](/CodecLab/it/chartwindowrequest/)

  Il grafico da aprire in una finestra a parte: la curva qualità/bitrate di un video o i grafici lungo il video di un'analisi.

- `struct` [`QueueToolbarIndicator`](/CodecLab/it/queuetoolbarindicator/)

  L'indicatore della coda nella barra degli strumenti, visibile da ogni sezione mentre c'è un lavoro.

- `struct` [`QueueStatusView`](/CodecLab/it/queuestatusview/)

  Lo stato della coda dei lavori, sotto i pulsanti che la riempiono: «Crea serie» e «Crea esperimento» in Esperimenti video, «Crea serie audio» in Esperimenti audio.

- `struct` [`ClipEditor`](/CodecLab/it/clipeditor/)

  L'interruttore «Usa solo uno spezzone del file», con inizio e durata in secondi.
