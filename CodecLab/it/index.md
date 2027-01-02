---
title: "CodecLab"
subtitle: "Codifica video su Mac"
permalink: "/CodecLab/it/"
kind: app
---

Un laboratorio per Mac che codifica i video in H.264 e HEVC, misura la qualità delle codifiche e spiega i risultati in una relazione.

## Panoramica

Comprimere un video vuol dire scegliere: con quale codec (H.264 o HEVC), con quale encoder (il blocco video del chip Apple, veloce, oppure x264 e x265 sulla CPU, lenti ma più efficienti) e con quanti bit al secondo. Ogni scelta cambia la qualità, la dimensione del file e il tempo di codifica. CodecLab serve a vedere queste differenze con i numeri, sullo stesso video, invece di indovinarle.

L'app fa quattro cose:

- **Codifica** lo stesso video con configurazioni diverse, una alla volta, in una coda di lavori che si può mettere in pausa o annullare. Con «Crea serie» prepara da sola fino a otto codifiche che bastano per un confronto completo tra hardware e software.
- **Misura** la qualità di ogni codifica confrontandola fotogramma per fotogramma con l'originale, con tre metriche: VMAF, che stima la qualità percepita da uno spettatore (modello VMAF v1 di Netflix, calcolato a 10 bit), PSNR e SSIM.
- **Mostra** i risultati in grafici: la curva qualità/bitrate di ogni configurazione, il BD-rate (quanto bitrate risparmia una configurazione rispetto a un'altra, a parità di qualità), il VMAF, il QP e la dimensione di ogni fotogramma lungo il video.
- **Scrive** una relazione per ogni file originale: i fatti misurati, una classifica per VMAF medio e la codifica migliore tra quelle provate, scelta con un criterio dichiarato.

CodecLab non elabora i video da solo: si appoggia a FFmpeg e FFprobe, installati con Homebrew. FFprobe legge le caratteristiche dei file. FFmpeg esegue le codifiche software, con x264 e x265, e le analisi della qualità, con libvmaf; per le codifiche hardware, invece, fa da tramite verso VideoToolbox, cioè il blocco video del chip Apple, che svolge il lavoro vero e proprio (lo stesso vale per l'encoder AAC di Apple, AudioToolbox). CodecLab prepara i comandi, li esegue in coda e ne legge i risultati.

### Come si usa

1. In **Sistema** si controlla che FFmpeg, FFprobe, libvmaf e gli encoder hardware siano disponibili.
2. In **Libreria** si aggiunge un file video (o audio): CodecLab ne legge contenitore, tracce e bitrate. Con «Avvia analisi» esamina il video originale: struttura dei fotogrammi I, P e B e bitrate di una codifica di prova.
3. In **Esperimenti video** si sceglie il file e si crea una serie hardware / software, oppure singoli esperimenti con impostazioni a scelta. Codifiche e analisi partono in coda.
4. In **Analisi qualità** si leggono curve, BD-rate e grafici di ogni codifica, e si confrontano a occhio i fotogrammi con l'originale.
5. In **Relazioni** si legge la sintesi del lavoro su un file, da copiare o salvare in Markdown.

**Esperimenti audio** misura invece il peso della traccia audio a diversi bitrate AAC, e **Cerca codifiche** trova le codifiche scrivendo una frase, per esempio «HEVC via hardware con VMAF sopra 90».

### Requisiti

- macOS 26 o successivo, su un Mac con chip Apple.
- FFmpeg e FFprobe di Homebrew, in `/opt/homebrew/bin`, con libvmaf e i suoi modelli VMAF v1 per l'analisi della qualità.
- Apple Intelligence è facoltativa e deve essere attivata in macOS.

### Come è organizzato il codice

Il progetto è diviso in quattro cartelle, che corrispondono agli argomenti qui sotto:

- **App**: il punto di ingresso e lo stato dell'app, diviso in parti piccole: [`AppViewModel`](/CodecLab/it/appviewmodel/) (ciò che le viste leggono e chiedono), [`ToolStatus`](/CodecLab/it/toolstatus/) (gli strumenti), [`LibraryStore`](/CodecLab/it/librarystore/) (i file originali), [`ExperimentRecords`](/CodecLab/it/experimentrecords/) (esperimenti e risultati), [`JobQueue`](/CodecLab/it/jobqueue/) (la coda) e [`JobFactory`](/CodecLab/it/jobfactory/) (la preparazione dei lavori).
- **Models**: i dati, cioè file della Libreria, esperimenti, impostazioni di codifica e risultati delle analisi.
- **Services**: il lavoro vero e proprio, cioè l'esecuzione di FFmpeg e FFprobe, la lettura dei loro risultati, i calcoli (BD-rate, classifica, relazione, ricerca) e il salvataggio.
- **Views**: le sezioni della finestra e i grafici.

Le viste non eseguono mai FFmpeg direttamente: chiedono ad [`AppViewModel`](/CodecLab/it/appviewmodel/), che controlla che l'operazione sia possibile e la affida al componente giusto. Tutto il lavoro che decodifica o codifica un intero video (codifiche, analisi della qualità, analisi dell'originale, codifica di prova delle serie) passa dalla coda, un lavoro alla volta, così i tempi misurati restano confrontabili e ogni lavoro si può mettere in pausa o annullare. Fuori dalla coda restano solo le letture brevi: le informazioni di un file, il bitrate dei primi 60 secondi e l'estrazione di un fotogramma da confrontare.

Le operazioni che eseguono FFmpeg sono descritte da un solo protocollo ([`MediaServices`](/CodecLab/it/mediaservices/)): l'app usa quelle vere ([`FFmpegServices`](/CodecLab/it/ffmpegservices/)), i test dei flussi un servizio finto. I calcoli sui risultati sono funzioni senza stato, verificate dai test.

### Come sono salvati i dati

I dati stanno in `~/Library/Application Support/CodecLab`: un file JSON per la Libreria, uno per gli esperimenti video, uno per le analisi e uno per gli esperimenti audio ([`JSONStore`](/CodecLab/it/jsonstore/)). Ogni file contiene il numero di versione del formato; quelli delle versioni precedenti vengono convertiti all'avvio, conservando una copia dell'originale. I valori di ogni fotogramma (VMAF, dimensioni, tipi, QP), che sono la parte pesante, stanno in file a parte nella cartella `FrameData` ([`FrameDataStore`](/CodecLab/it/framedatastore/)) e si leggono solo quando un grafico li mostra. Le operazioni che toccano più file, come rimuovere un file della Libreria con i suoi esperimenti, salvano tutto o niente ([`PersistenceTransaction`](/CodecLab/it/persistencetransaction/)).

## Argomenti

### L'app e il suo stato

- `struct` [`CodecLabApp`](/CodecLab/it/codeclabapp/)

  Il punto di ingresso di CodecLab: apre la finestra principale e, su richiesta, le finestre dei grafici ingranditi.

- `struct` [`ContentView`](/CodecLab/it/contentview/)

  La finestra principale: a sinistra la barra laterale con le sezioni, a destra la sezione scelta.

- `enum` [`ContentSection`](/CodecLab/it/contentsection/)

  Le sezioni elencate nella barra laterale, nell'ordine in cui si lavora.

- `class` [`AppViewModel`](/CodecLab/it/appviewmodel/)

  Il punto d'incontro tra l'interfaccia e il resto dell'app.

- `class` [`ToolStatus`](/CodecLab/it/toolstatus/)

  Che cosa c'è sul Mac: le versioni di FFmpeg e FFprobe e i componenti che servono a CodecLab.

- `class` [`LibraryStore`](/CodecLab/it/librarystore/)

  I file originali della Libreria, salvati in `MediaLibrary.json`.

- `class` [`ExperimentRecords`](/CodecLab/it/experimentrecords/)

  Gli esperimenti e i loro risultati, salvati in `EncodingExperiments.json`, `QualityAnalysis.json` e `AudioExperiments.json`, più i valori per fotogramma ([`FrameDataStore`](/CodecLab/it/framedatastore/)).

### La coda dei lavori

- `class` [`JobQueue`](/CodecLab/it/jobqueue/)

  La coda dei lavori di FFmpeg: esegue un lavoro alla volta, nell'ordine in cui è stato chiesto.

- `class` [`ActiveJob`](/CodecLab/it/activejob/)

  Il lavoro in esecuzione in questo momento: una codifica, un'analisi della qualità, una codifica audio, l'analisi di un video originale o la preparazione di una serie.

- `struct` [`QueuedJob`](/CodecLab/it/queuedjob/)

  Un lavoro in attesa nella coda: parte quando quelli prima di lui sono terminati.

- `struct` [`PreparedJob`](/CodecLab/it/preparedjob/)

  Un lavoro pronto a partire: come mostrarlo all'utente e che cosa eseguire.

- `struct` [`JobContext`](/CodecLab/it/jobcontext/)

  Ciò che la coda mette a disposizione del lavoro in esecuzione: il modo di comunicare fase e avanzamento, il controllo del processo FFmpeg (con cui la coda può metterlo in pausa o terminarlo) e il cronometro, che esclude le pause.

- `struct` [`JobProgressView`](/CodecLab/it/jobprogressview/)

  L'avanzamento del lavoro in corso (codifica, analisi, codifica audio, analisi di un originale o preparazione di una serie), con i pulsanti per metterlo in pausa o annullarlo.

- `class` [`JobFactory`](/CodecLab/it/jobfactory/)

  La preparazione dei lavori della coda: è la funzione [`prepare`](/CodecLab/it/jobqueue/#prepare) della coda.

- `struct` [`SeriesRequest`](/CodecLab/it/seriesrequest/)

  Che cosa serve per preparare una serie quando il suo lavoro arriva in testa alla coda.

- `enum` [`OutputNaming`](/CodecLab/it/outputnaming/)

  I nomi dei file prodotti dalle serie.

- `struct` [`PartialFileJournal`](/CodecLab/it/partialfilejournal/)

  Il file parziale che una codifica sta scrivendo, annotato nelle preferenze dell'app.

### File della Libreria

- `struct` [`MediaLibraryItem`](/CodecLab/it/medialibraryitem/)

  Un file della Libreria: il video (o l'audio) originale da cui partono tutti gli esperimenti.

- `struct` [`VideoSummary`](/CodecLab/it/videosummary/)

  Le caratteristiche del video originale che servono spesso: risoluzione, frame rate, bitrate e se è compresso o no.

- `enum` [`Bookmark`](/CodecLab/it/bookmark/)

  La creazione e la risoluzione dei bookmark: riferimenti a un file che macOS sa ritrovare anche se il file viene spostato o rinominato.

- `enum` [`MediaLibraryError`](/CodecLab/it/medialibraryerror/)

  Gli errori che riguardano i file della Libreria e degli esperimenti, con un messaggio comprensibile: per esempio un file originale spostato su un disco non collegato.

- `enum` [`FileIdentity`](/CodecLab/it/fileidentity/)

  Il confronto tra due file: dice se due posizioni indicano lo stesso file sul disco.

- `struct` [`FFprobeDocument`](/CodecLab/it/ffprobedocument/)

  Le informazioni su un file lette da FFprobe: le tracce che contiene e il contenitore.

- `struct` [`FFprobeStream`](/CodecLab/it/ffprobestream/)

  Una traccia del file (video, audio o altro), come la descrive FFprobe.

- `struct` [`FFprobeFormat`](/CodecLab/it/ffprobeformat/)

  Le informazioni sul contenitore del file (MP4, MOV, MKV…): formato, durata, dimensione e bitrate complessivo.

- `struct` [`StreamBitrateAnalysis`](/CodecLab/it/streambitrateanalysis/)

  L'analisi del bitrate di una traccia, sui primi 60 secondi del file: costante o variabile, con il metodo usato e i valori misurati.

- `enum` [`StreamBitrateMode`](/CodecLab/it/streambitratemode/)

  Se una traccia ha un bitrate costante (CBR) o variabile (VBR), oppure se non è stato possibile stabilirlo.

- `enum` [`StreamBitrateClassificationMethod`](/CodecLab/it/streambitrateclassificationmethod/)

  Come è stato stabilito il tipo di bitrate: dalle dimensioni dei frame (preciso, solo per l'audio MPEG) o stimandolo dalla variabilità del bitrate (per tutti gli altri codec).

### Analisi del video originale

- `struct` [`SourceAnalysisResult`](/CodecLab/it/sourceanalysisresult/)

  La scansione dei fotogrammi del file originale: quanti I, P e B contiene e la loro sequenza.

- `enum` [`ComplexityProbe`](/CodecLab/it/complexityprobe/)

  La codifica di prova che misura quanto è difficile comprimere un video, per scegliere i bitrate di «Crea serie».

- `struct` [`ComplexityMeasurement`](/CodecLab/it/complexitymeasurement/)

  Il risultato della codifica di prova sull'intero file originale, mostrato nella Libreria.

- `struct` [`FileFingerprint`](/CodecLab/it/filefingerprint/)

  L'impronta di un file: dimensione e data di modifica.

### Esperimenti e impostazioni di codifica

- `struct` [`EncodingExperiment`](/CodecLab/it/encodingexperiment/)

  Un esperimento video: un file originale, le impostazioni con cui codificarlo e, dopo la codifica, il file prodotto con le sue misure.

- `struct` [`EncodingSettings`](/CodecLab/it/encodingsettings/)

  Tutte le impostazioni di una codifica video: codec, profilo, encoder, controllo del bitrate, GOP, B-frame, audio ed eventuale spezzone.

- `enum` [`VideoCodec`](/CodecLab/it/videocodec/)

  I codec video che CodecLab sa usare: H.264 (detto anche AVC), il più diffuso, e H.265 (HEVC), più recente ed efficiente.

- `enum` [`VideoProfile`](/CodecLab/it/videoprofile/)

  Il profilo di codifica: l'insieme di strumenti di compressione che l'encoder può usare.

- `enum` [`EncodingBackend`](/CodecLab/it/encodingbackend/)

  Dove avviene la codifica: sul blocco video del chip Apple (hardware, tramite VideoToolbox) o sulla CPU (software, con x264 e x265).

- `enum` [`EncodingRateControlMode`](/CodecLab/it/encodingratecontrolmode/)

  Il modo in cui l'encoder decide quanti bit usare.

- `enum` [`AudioEncodingMode`](/CodecLab/it/audioencodingmode/)

  Che cosa fare della traccia audio quando si codifica un video: copiarla così com'è, senza perdita e senza tempo aggiuntivo, oppure ricodificarla in AAC a un bitrate scelto.

- `struct` [`ClipRange`](/CodecLab/it/cliprange/)

  La parte del file da usare negli esperimenti: un inizio e una durata, in secondi.

- `enum` [`ComparisonSeries`](/CodecLab/it/comparisonseries/)

  Le otto codifiche di «Crea serie»: lo stesso codec via hardware e via software, agli stessi quattro bitrate.

- `struct` [`CurveKey`](/CodecLab/it/curvekey/)

  L'identità di una curva qualità/bitrate: tutto ciò che distingue una configurazione, tranne il valore di bitrate, CRF o QP che varia lungo la curva.

- `enum` [`ExperimentStatus`](/CodecLab/it/experimentstatus/)

  Lo stato di un esperimento video o audio: pronto, completato o fallito.

- `struct` [`EncodingOutputInfo`](/CodecLab/it/encodingoutputinfo/)

  Le misure del video prodotto da una codifica riuscita: dimensione del file, durata, bitrate effettivo e tempo impiegato.

- `struct` [`AudioExperiment`](/CodecLab/it/audioexperiment/)

  Un esperimento audio: la sola traccia audio di un file, codificata in AAC a un certo bitrate.

- `enum` [`AudioEncoder`](/CodecLab/it/audioencoder/)

  I due encoder AAC che Esperimenti audio mette a confronto: quello interno di FFmpeg e quello di Apple (AudioToolbox), lo stesso usato da macOS.

- `struct` [`AudioOutputInfo`](/CodecLab/it/audiooutputinfo/)

  Le misure del file .m4a prodotto da un esperimento audio: dimensione, bitrate effettivo, durata e tempo di codifica.

### Codifica e strumenti esterni

- `struct` [`EncodingService`](/CodecLab/it/encodingservice/)

  La codifica di un video con FFmpeg, secondo le impostazioni di un esperimento.

- `struct` [`AudioEncodingService`](/CodecLab/it/audioencodingservice/)

  La codifica della traccia audio di un file in AAC, in un file .m4a: è il lavoro degli Esperimenti audio.

- `struct` [`EncodingServiceOutput`](/CodecLab/it/encodingserviceoutput/)

  Il risultato di una codifica video riuscita: le misure del file prodotto e, per le codifiche software, il QP di ogni fotogramma.

- `enum` [`FFmpegProcessRunner`](/CodecLab/it/ffmpegprocessrunner/)

  L'esecuzione di FFmpeg e FFprobe come processi separati, con avanzamento, pausa e annullamento.

- `class` [`FFmpegProcessControl`](/CodecLab/it/ffmpegprocesscontrol/)

  Il telecomando del processo FFmpeg in esecuzione: permette di sospenderlo, riprenderlo e terminarlo.

- `struct` [`ProcessExecutionResult`](/CodecLab/it/processexecutionresult/)

  Ciò che un processo terminato ha scritto (output e messaggi di errore) e il suo codice di uscita.

- `struct` [`FFprobeService`](/CodecLab/it/ffprobeservice/)

  La lettura delle informazioni di un file con FFprobe: tracce, contenitore, pacchetti e tipi di fotogramma.

- `struct` [`MediaToolService`](/CodecLab/it/mediatoolservice/)

  La verifica, all'avvio, che sul Mac ci sia tutto ciò che serve a CodecLab.

- `struct` [`MediaToolStatus`](/CodecLab/it/mediatoolstatus/)

  Il risultato della verifica degli strumenti, mostrato nella sezione Sistema: le versioni di FFmpeg e FFprobe, la disponibilità degli encoder hardware, di libvmaf e dell'AAC di Apple, con le informazioni su ciascuno.

- `enum` [`MediaToolPaths`](/CodecLab/it/mediatoolpaths/)

  Dove CodecLab cerca FFmpeg e FFprobe: nella cartella in cui li installa Homebrew sui Mac con chip Apple, `/opt/homebrew/bin`.

- `struct` [`AppError`](/CodecLab/it/apperror/)

  Un errore con un messaggio già pronto da mostrare all'utente, in italiano e senza dettagli tecnici superflui.

- `protocol` [`MediaServices`](/CodecLab/it/mediaservices/)

  Le operazioni che eseguono FFmpeg o FFprobe, usate da [`AppViewModel`](/CodecLab/it/appviewmodel/) e [`JobFactory`](/CodecLab/it/jobfactory/).

- `struct` [`FFmpegServices`](/CodecLab/it/ffmpegservices/)

  I servizi veri, che eseguono FFmpeg e FFprobe.

### Analisi della qualità

- `struct` [`QualityAnalysisService`](/CodecLab/it/qualityanalysisservice/)

  L'analisi della qualità: il confronto del video codificato con l'originale, fotogramma per fotogramma.

- `struct` [`VideoQualityAnalysisResult`](/CodecLab/it/videoqualityanalysisresult/)

  Il risultato di un'analisi della qualità: quanto il video codificato è fedele all'originale.

- `struct` [`QualityAnalysisOutput`](/CodecLab/it/qualityanalysisoutput/)

  Il risultato di un'analisi appena conclusa: il riepilogo da salvare nell'elenco delle analisi e i valori di ogni fotogramma, da salvare a parte.

- `struct` [`AnalysisFrameData`](/CodecLab/it/analysisframedata/)

  I valori di ogni fotogramma di un'analisi, salvati in un file a parte (vedi [`FrameDataStore`](/CodecLab/it/framedatastore/)).

- `struct` [`VMAFPlan`](/CodecLab/it/vmafplan/)

  Il modello VMAF usato e l'eventuale cambio di risoluzione prima del calcolo.

- `struct` [`VMAFFrameStatistics`](/CodecLab/it/vmafframestatistics/)

  Le statistiche del VMAF per fotogramma salvate nel risultato: quanti valori, minimo e fotogramma peggiore.

- `struct` [`VMAFReport`](/CodecLab/it/vmafreport/)

  Il rapporto prodotto da libvmaf durante l'analisi: le medie delle metriche e il VMAF di ogni fotogramma.

- `struct` [`QualityMetricSummary`](/CodecLab/it/qualitymetricsummary/)

  Le medie delle tre metriche di qualità sull'intero video: VMAF, PSNR della luminanza e SSIM.

- `struct` [`FrameQuantizationSample`](/CodecLab/it/framequantizationsample/)

  Il QP (parametro di quantizzazione) di un fotogramma, come lo riporta l'encoder software.

- `enum` [`FrameQuantizationParser`](/CodecLab/it/framequantizationparser/)

  La lettura del QP di ogni fotogramma dai dati scritti dagli encoder software: il log di debug di x264 e il file CSV di x265.

- `enum` [`FrameSizeStatistics`](/CodecLab/it/framesizestatistics/)

  I calcoli sulle dimensioni dei fotogrammi del video codificato: il loro ordine di visualizzazione e il bitrate di ogni secondo.

- `struct` [`VideoFrameTypeSummary`](/CodecLab/it/videoframetypesummary/)

  Quanti fotogrammi I, P e B contiene un video.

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

- `enum` [`ReportBuilder`](/CodecLab/it/reportbuilder/)

  La scrittura della relazione a partire dai dati salvati: tutto il testo è composto da CodecLab con i valori misurati.

- `struct` [`AnalysisReport`](/CodecLab/it/analysisreport/)

  La relazione su un file originale: il riassunto, in italiano, di tutto il lavoro fatto su quel file.

- `struct` [`ReportSection`](/CodecLab/it/reportsection/)

  Una sezione della relazione (File originale, Esperimenti video, Qualità, Audio): paragrafi scritti da CodecLab con i valori misurati e, se serve, una tabella.

- `struct` [`ReportTable`](/CodecLab/it/reporttable/)

  Una tabella della relazione, per esempio il VMAF per bitrate obiettivo, con la sua versione in Markdown.

### Ricerca

- `enum` [`ExperimentSearch`](/CodecLab/it/experimentsearch/)

  La ricerca a parole di Cerca codifiche: trasforma una frase come «HEVC via hardware su Sintel con VMAF sopra 90» in un filtro ([`ExperimentSearchFilter`](/CodecLab/it/experimentsearchfilter/)).

- `struct` [`ExperimentSearchFilter`](/CodecLab/it/experimentsearchfilter/)

  Il filtro di Cerca codifiche: le condizioni che una codifica deve soddisfare per comparire tra i risultati.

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

- `class` [`AudioPreviewPlayer`](/CodecLab/it/audiopreviewplayer/)

  Riproduce i file .m4a degli esperimenti audio e i file originali, uno alla volta.

- `struct` [`ReportView`](/CodecLab/it/reportview/)

  La sezione Relazioni: il punto d'arrivo del lavoro su un file.

- `struct` [`SearchView`](/CodecLab/it/searchview/)

  La sezione Cerca codifiche: trovare le codifiche scrivendo che cosa si cerca, per esempio «HEVC via hardware con VMAF sopra 90».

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

- `enum` [`MediaValueFormatter`](/CodecLab/it/mediavalueformatter/)

  La scrittura di durate, dimensioni e bitrate nel formato italiano: «1:05», «4,9 MB», «755 kb/s», «1,2 Mb/s».

### Salvataggio

- `class` [`JSONStore`](/CodecLab/it/jsonstore/)

  Un elenco di elementi salvato in un file JSON: è il modo in cui CodecLab conserva i dati tra un avvio e l'altro.

- `struct` [`PersistenceTransaction`](/CodecLab/it/persistencetransaction/)

  Più salvataggi che riescono tutti o nessuno: se uno fallisce, quelli già fatti vengono annullati riscrivendo il contenuto precedente.

- `class` [`FrameDataStore`](/CodecLab/it/framedatastore/)

  I valori di ogni fotogramma, in file separati dagli elenchi principali.

- `enum` [`StorageLocation`](/CodecLab/it/storagelocation/)

  Dove CodecLab conserva i propri dati.

### Altri tipi

- `struct` [`OutputReplacedError`](/CodecLab/it/outputreplacederror/)

  Un errore arrivato dopo che il file prodotto è già stato messo nella destinazione, al posto del file che c'era, se c'era.
