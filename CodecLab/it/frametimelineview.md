---
title: "FrameTimelineView"
description: "I valori di ogni fotogramma lungo il video, in grafici sullo stesso asse: VMAF, QP (solo per le codifiche software) e dimensione o bitrate al secondo."
kind: struct
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Views/Charts.swift#L522-L916"
---

I valori di ogni fotogramma lungo il video, in grafici impilati sullo stesso asse: VMAF, QP (solo per le codifiche software) e dimensione dei fotogrammi o bitrate di ogni secondo.

```swift
struct FrameTimelineView: View
```

## Panoramica

Il puntatore li attraversa tutti insieme: così si vede se un calo di qualità coincide con un QP più alto, con fotogrammi più piccoli o con un fotogramma I. Un clic sulla curva del VMAF apre il confronto di quel fotogramma con l'originale.

## Proprietà

### <a id="vmaf" href="#vmaf">`vmaf`</a>

```swift
let vmaf: [Double]
```

Il VMAF di ogni fotogramma.

### <a id="quantization" href="#quantization">`quantization`</a>

```swift
var quantization: [FrameQuantizationSample] = []
```

Il QP di ogni fotogramma, in ordine di visualizzazione; vuoto per VideoToolbox.

### <a id="framesizes" href="#framesizes">`frameSizes`</a>

```swift
var frameSizes: [Int] = []
```

La dimensione di ogni fotogramma, in byte; vuoto nelle analisi che non la registravano.

### <a id="frametypes" href="#frametypes">`frameTypes`</a>

```swift
var frameTypes: String = ""
```

Il tipo di ogni fotogramma, una lettera per fotogramma; vuoto se non è noto.

### <a id="framespersecond" href="#framespersecond">`framesPerSecond`</a>

```swift
var framesPerSecond: Double? = nil
```

Il frame rate: serve per l'istante di ogni fotogramma e per il bitrate al secondo.

### <a id="startseconds" href="#startseconds">`startSeconds`</a>

```swift
var startSeconds: Double = 0
```

L'istante dell'originale da cui parte il confronto (inizio dello spezzone, oppure 0).

### <a id="onselectframe" href="#onselectframe">`onSelectFrame`</a>

```swift
var onSelectFrame: ((Int) -> Void)? = nil
```

Se presente, un clic sulla curva del VMAF apre il confronto del fotogramma indicato.

### <a id="heightscale" href="#heightscale">`heightScale`</a>

```swift
var heightScale: CGFloat = 1
```

Quanto più alti disegnare i grafici: 1 nella scheda, di più nella finestra ingrandita.

### <a id="onenlarge" href="#onenlarge">`onEnlarge`</a>

```swift
var onEnlarge: (() -> Void)? = nil
```

Apre i grafici in una finestra a parte; `nil` nella finestra stessa.

### <a id="body" href="#body">`body`</a>

```swift
var body: some View { get }
```

## Vedi anche

### Grafici e componenti condivisi

- `struct` [`QualityCurveChartView`](/CodecLab/it/qualitycurvechartview/)

  La curva qualità/bitrate di un video: una linea per configurazione, un punto per codifica.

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

- `enum` [`MediaValueFormatter`](/CodecLab/it/mediavalueformatter/)

  La scrittura di durate, dimensioni e bitrate nel formato italiano: «1:05», «4,9 MB», «755 kb/s», «1,2 Mb/s».
