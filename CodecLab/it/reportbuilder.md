---
title: "ReportBuilder"
kind: enum
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Services/ReportService.swift#L115-L682"
---

La scrittura della relazione a partire dai dati salvati: tutto il testo è composto da CodecLab con i valori misurati.

```swift
enum ReportBuilder
```

## Panoramica

La relazione riporta fatti e applica un solo criterio, dichiarato: descrive il file originale e le codifiche fatte, riporta la classifica per VMAF medio, i tempi e una tabella, e indica la codifica migliore tra quelle provate (vedi [`QualityInsights`](/CodecLab/it/qualityinsights/)). Si aggiorna da sola quando cambiano esperimenti o analisi.

## Metodi di tipo

### <a id="report(sourcename:item:document:filefingerprint:experiments:analyses:audioexperiments:)" href="#report(sourcename:item:document:filefingerprint:experiments:analyses:audioexperiments:)">`report(sourceName:item:document:fileFingerprint:experiments:analyses:audioExperiments:)`</a>

```swift
static func report(
    sourceName: String,
    item: MediaLibraryItem?,
    document: FFprobeDocument?,
    fileFingerprint: FileFingerprint? = nil,
    experiments: [EncodingExperiment],
    analyses: [VideoQualityAnalysisResult],
    audioExperiments: [AudioExperiment]
) -> AnalysisReport
```

Prepara la relazione su un file originale.

Le sezioni senza dati (per esempio l'audio, se non ci sono esperimenti audio) vengono omesse.

#### Parametri

- `sourceName`

  Il nome del file originale.

- `item`

  L'elemento della Libreria, se c'è ancora.

- `document`

  Le informazioni lette ora da FFprobe; `nil` se il file non è raggiungibile.

- `fileFingerprint`

  L'impronta attuale del file: le analisi salvate del video originale si usano solo se corrispondono; `nil` se il file non è raggiungibile (si usano quelle salvate).

- `experiments`

  Gli esperimenti video del file.

- `analyses`

  Le analisi di quegli esperimenti.

- `audioExperiments`

  Gli esperimenti audio del file.

#### Restituisce

La relazione, con la codifica migliore tra quelle provate, se c'è.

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

- `enum` [`BDRate`](/CodecLab/it/bdrate/)

  Il BD-rate (Bjøntegaard Delta rate): di quanto bitrate in più o in meno ha bisogno una configurazione rispetto a un'altra per ottenere la stessa qualità.

- `enum` [`QualityInsights`](/CodecLab/it/qualityinsights/)

  I due giudizi della relazione sulla qualità, volutamente semplici: la classifica delle configurazioni per VMAF medio e la codifica migliore tra quelle provate.

- `struct` [`AnalysisReport`](/CodecLab/it/analysisreport/)

  La relazione su un file originale: il riassunto, in italiano, di tutto il lavoro fatto su quel file.

- `struct` [`ReportSection`](/CodecLab/it/reportsection/)

  Una sezione della relazione (File originale, Esperimenti video, Qualità, Audio): paragrafi scritti da CodecLab con i valori misurati e, se serve, una tabella.

- `struct` [`ReportTable`](/CodecLab/it/reporttable/)

  Una tabella della relazione, per esempio il VMAF per bitrate obiettivo, con la sua versione in Markdown.
