---
title: "FlowLayout"
kind: struct
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Views/SharedViews.swift#L519-L574"
---

Dispone le viste in righe, andando a capo quando non c'è più spazio, come le parole di un testo.

```swift
struct FlowLayout: Layout
```

## Panoramica

La usano le etichette di Cerca codifiche e le righe del BD-rate, dove i nomi delle configurazioni possono essere lunghi.

## Proprietà

### <a id="spacing" href="#spacing">`spacing`</a>

```swift
var spacing: CGFloat
```

Lo spazio tra le viste e tra le righe.

## Metodi

### <a id="sizethatfits(proposal:subviews:cache:)" href="#sizethatfits(proposal:subviews:cache:)">`sizeThatFits(proposal:subviews:cache:)`</a>

```swift
func sizeThatFits(
    proposal: ProposedViewSize,
    subviews: Subviews,
    cache: inout ()
) -> CGSize
```

### <a id="placesubviews(in:proposal:subviews:cache:)" href="#placesubviews(in:proposal:subviews:cache:)">`placeSubviews(in:proposal:subviews:cache:)`</a>

```swift
func placeSubviews(
    in bounds: CGRect,
    proposal: ProposedViewSize,
    subviews: Subviews,
    cache: inout ()
)
```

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
