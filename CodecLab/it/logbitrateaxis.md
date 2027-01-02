---
title: "LogBitrateAxis"
kind: struct
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Views/Charts.swift#L117-L156"
---

L'asse dei bitrate dei grafici, in scala logaritmica, con valori intermedi leggibili.

```swift
struct LogBitrateAxis
```

## Panoramica

La scala logaritmica rende le curve quasi rette e più facili da confrontare. Lasciato a Swift Charts, però, l'asse mostrerebbe solo le potenze di 10 (10, 100, 1000), troppo poche per leggere i punti.

## Inizializzatori

### <a id="init(bitrateskbps:)" href="#init(bitrateskbps:)">`init(bitratesKbps:)`</a>

```swift
init(bitratesKbps: [Double])
```

Calcola l'asse adatto ai punti.

#### Parametri

- `bitratesKbps`

  I bitrate dei punti, in kb/s. Senza punti, l'asse va da 10 a 10 000 kb/s.

## Proprietà

### <a id="domain" href="#domain">`domain`</a>

```swift
let domain: ClosedRange<Double>
```

Il dominio: dal bitrate più basso al più alto, con un margine del 15% per lato.

### <a id="ticks" href="#ticks">`ticks`</a>

```swift
let ticks: [Double]
```

I valori con etichetta e linea di griglia: 1-2-5 per decade negli intervalli ampi, più fitti in quelli stretti.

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

- `enum` [`MediaValueFormatter`](/CodecLab/it/mediavalueformatter/)

  La scrittura di durate, dimensioni e bitrate nel formato italiano: «1:05», «4,9 MB», «755 kb/s», «1,2 Mb/s».
