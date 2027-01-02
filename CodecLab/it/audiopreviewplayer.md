---
title: "AudioPreviewPlayer"
kind: class
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Views/AudioPreviewPlayer.swift#L16-L114"
---

Riproduce i file .m4a degli esperimenti audio e i file originali, uno alla volta.

```swift
@MainActor
@Observable
final class AudioPreviewPlayer
```

## Panoramica

Le misure dicono quanto pesa una traccia; l'ascolto dice come suona. Avviare un file ferma quello in corso, così si possono confrontare l'originale e i diversi bitrate passando dall'uno all'altro. Dell'originale si ascolta solo lo spezzone codificato, se la serie ne usa uno. La riproduzione si ferma da sola alla fine.

Usa AVPlayer, che legge anche la traccia audio dei file video. I formati che AVFoundation non sa riprodurre (per esempio alcuni MKV) vengono segnalati con un errore.

## Proprietà

### <a id="playing" href="#playing">`playing`</a>

```swift
private(set) var playing: Track?
```

Il file in riproduzione; `nil` se non suona niente.

### <a id="loading" href="#loading">`loading`</a>

```swift
private(set) var loading: Track?
```

Il file che si sta aprendo; `nil` se non se ne sta aprendo nessuno.

## Metodi

### <a id="play(_:url:clip:)" href="#play(_:url:clip:)">`play(_:url:clip:)`</a>

```swift
func play(
    _ track: Track,
    url: URL,
    clip: ClipRange? = nil
) async throws
```

Riproduce un file, fermando quello in corso.

#### Parametri

- `track`

  Che cosa si ascolta.

- `url`

  Il file.

- `clip`

  Lo spezzone da ascoltare; `nil` per il file intero.

#### Errori

Un errore se il file non si apre o non ha un audio che AVFoundation sa riprodurre.

### <a id="stop()" href="#stop()">`stop()`</a>

```swift
func stop()
```

Ferma la riproduzione, o l'apertura di un file, se c'è.

## Enumerazione <a id="track" href="#track">`Track`</a>

```swift
enum Track: Hashable
```

Che cosa si sta ascoltando.

## Casi di Track

### <a id="track/encoded(_:)" href="#track/encoded(_:)">`encoded(_:)`</a>

```swift
case encoded(UUID)
```

Il file codificato di un esperimento audio.

### <a id="track/original(_:)" href="#track/original(_:)">`original(_:)`</a>

```swift
case original(String)
```

L'originale di un gruppo di esperimenti (stesso file e stesso spezzone).

## Vedi anche

### Sezioni della finestra

- `struct` [`SystemView`](/CodecLab/it/systemview/)

  La sezione Sistema, la prima che si vede: che cosa c'è sul Mac e che cosa serve a CodecLab.

- `struct` [`LibraryView`](/CodecLab/it/libraryview/)

  La sezione Libreria: i file originali su cui lavorare.

- `struct` [`SourceDetailView`](/CodecLab/it/sourcedetailview/)

  Il dettaglio del file selezionato nella Libreria: contenitore, tracce, bitrate e analisi del video originale.

- `struct` [`MediaDetailsView`](/CodecLab/it/mediadetailsview/)

  Le informazioni su contenitore e tracce di un file, con l'analisi del bitrate (costante o variabile).

- `struct` [`ExperimentsView`](/CodecLab/it/experimentsview/)

  La sezione Esperimenti video: dove si preparano e si lanciano le codifiche.

- `struct` [`AnalysisView`](/CodecLab/it/analysisview/)

  La sezione Analisi qualità: dove si leggono i risultati delle analisi e si confrontano le codifiche.

- `struct` [`AudioView`](/CodecLab/it/audioview/)

  La sezione Esperimenti audio: quanto pesa la traccia audio di un file a diversi bitrate AAC.

- `struct` [`ReportView`](/CodecLab/it/reportview/)

  La sezione Relazioni: il punto d'arrivo del lavoro su un file.

- `struct` [`SearchView`](/CodecLab/it/searchview/)

  La sezione Cerca codifiche: trovare le codifiche scrivendo che cosa si cerca, per esempio «HEVC via hardware con VMAF sopra 90».
