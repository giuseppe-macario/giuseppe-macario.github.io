---
title: "CodecLab"
subtitle: "Video encoding on Mac"
permalink: "/CodecLab/en/"
kind: app
---

A Mac lab that encodes video in H.264 and HEVC, measures the quality of the encodes and explains the results in a report.

## Overview

Compressing a video means making choices: which codec (H.264 or HEVC), which encoder (the Apple chip's video block, which is fast, or x264 and x265 on the CPU, which are slow but more efficient) and how many bits per second. Every choice changes the quality, the file size and the encoding time. CodecLab lets you see these differences in numbers, on the same video, instead of guessing them.

The app does four things:

- It **encodes** the same video with different configurations, one at a time, in a job queue that can be paused or cancelled. With “Crea serie” (Create series) it prepares up to eight encodes on its own, enough for a complete comparison between hardware and software.
- It **measures** the quality of each encode by comparing it with the original frame by frame, using three metrics: VMAF, which estimates the quality perceived by a viewer (Netflix's VMAF v1 model, computed at 10 bits), PSNR and SSIM.
- It **shows** the results in charts: the quality/bitrate curve of each configuration, the BD-rate (how much bitrate one configuration saves over another at equal quality), and the VMAF, QP and size of every frame along the video.
- It **writes** a report for each original file: the measured facts, a ranking by mean VMAF and the best encode among those tried, chosen with a stated criterion.

CodecLab does not process video by itself: it relies on FFmpeg and FFprobe, installed with Homebrew. FFprobe reads the characteristics of the files. FFmpeg runs the software encodes, with x264 and x265, and the quality analyses, with libvmaf; for hardware encodes, instead, it acts as an intermediary to VideoToolbox, that is, the Apple chip's video block, which does the actual work (the same goes for Apple's AAC encoder, AudioToolbox). CodecLab prepares the commands, runs them in a queue and reads their results.

### How to use it

1. In **Sistema** (System) you check that FFmpeg, FFprobe, libvmaf and the hardware encoders are available.
2. In **Libreria** (Library) you add a video (or audio) file: CodecLab reads its container, tracks and bitrate. With “Avvia analisi” (Start analysis) it examines the original video: the structure of the I, P and B frames and the bitrate of a trial encode.
3. In **Esperimenti video** (Video experiments) you choose the file and create a hardware / software series, or single experiments with settings of your choice. Encodes and analyses start in a queue.
4. In **Analisi qualità** (Quality analysis) you read the curves, BD-rate and charts of each encode, and compare its frames with the original by eye.
5. In **Relazioni** (Reports) you read the summary of the work on a file, which you can copy or save as Markdown.

**Esperimenti audio** (Audio experiments), instead, measures the size of the audio track at different AAC bitrates, and **Cerca codifiche** (Search encodes) finds encodes from a sentence you type in Italian, for example «HEVC via hardware con VMAF sopra 90» (hardware HEVC with VMAF above 90).

### Requirements

- macOS 26 or later, on a Mac with an Apple chip.
- FFmpeg and FFprobe from Homebrew, in `/opt/homebrew/bin`, with libvmaf and its VMAF v1 models for quality analysis.
- Apple Intelligence is optional and must be turned on in macOS.

### How the code is organized

The project is divided into four folders, which correspond to the topics below:

- **App**: the entry point and the app's state, divided into small parts: [`AppViewModel`](/CodecLab/en/appviewmodel/) (what the views read and request), [`ToolStatus`](/CodecLab/en/toolstatus/) (the tools), [`LibraryStore`](/CodecLab/en/librarystore/) (the original files), [`ExperimentRecords`](/CodecLab/en/experimentrecords/) (experiments and results), [`JobQueue`](/CodecLab/en/jobqueue/) (the queue) and [`JobFactory`](/CodecLab/en/jobfactory/) (job preparation).
- **Models**: the data, that is, Library files, experiments, encoding settings and analysis results.
- **Services**: the actual work, that is, running FFmpeg and FFprobe, reading their results, the calculations (BD-rate, ranking, report, search) and saving.
- **Views**: the sections of the window and the charts.

The views never run FFmpeg directly: they ask [`AppViewModel`](/CodecLab/en/appviewmodel/), which checks that the operation is possible and hands it to the right component. All the work that decodes or encodes an entire video (encodes, quality analyses, analysis of the original, trial encode of the series) goes through the queue, one job at a time, so that measured times stay comparable and every job can be paused or cancelled. Only short reads stay outside the queue: the information of a file, the bitrate of its first 60 seconds and the extraction of a frame to compare.

The operations that run FFmpeg are described by a single protocol ([`MediaServices`](/CodecLab/en/mediaservices/)): the app uses the real ones ([`FFmpegServices`](/CodecLab/en/ffmpegservices/)), the flow tests a fake service. The calculations on the results are stateless functions, verified by tests.

### How data is saved

The data is in `~/Library/Application Support/CodecLab`: one JSON file for the Library, one for the video experiments, one for the analyses and one for the audio experiments ([`JSONStore`](/CodecLab/en/jsonstore/)). Each file contains the version number of its format; files from earlier versions are converted at launch, keeping a copy of the original. The values of every frame (VMAF, sizes, types, QP), which are the heavy part, are in separate files in the `FrameData` folder ([`FrameDataStore`](/CodecLab/en/framedatastore/)) and are read only when a chart shows them. Operations that touch several files, such as removing a Library file with its experiments, save everything or nothing ([`PersistenceTransaction`](/CodecLab/en/persistencetransaction/)).

## Topics

### The app and its state

- `struct` [`CodecLabApp`](/CodecLab/en/codeclabapp/)

  CodecLab's entry point: it opens the main window and, on request, the windows of the enlarged charts.

- `struct` [`ContentView`](/CodecLab/en/contentview/)

  The main window: the sidebar with the sections on the left, the chosen section on the right.

- `enum` [`ContentSection`](/CodecLab/en/contentsection/)

  The sections listed in the sidebar, in the order in which you work.

- `class` [`AppViewModel`](/CodecLab/en/appviewmodel/)

  The meeting point between the interface and the rest of the app.

- `class` [`ToolStatus`](/CodecLab/en/toolstatus/)

  What is on the Mac: the versions of FFmpeg and FFprobe and the components CodecLab needs.

- `class` [`LibraryStore`](/CodecLab/en/librarystore/)

  The original files of the Library, saved in `MediaLibrary.json`.

- `class` [`ExperimentRecords`](/CodecLab/en/experimentrecords/)

  The experiments and their results, saved in `EncodingExperiments.json`, `QualityAnalysis.json` and `AudioExperiments.json`, plus the per-frame values ([`FrameDataStore`](/CodecLab/en/framedatastore/)).

### The job queue

- `class` [`JobQueue`](/CodecLab/en/jobqueue/)

  The FFmpeg job queue: it runs one job at a time, in the order in which they were requested.

- `class` [`ActiveJob`](/CodecLab/en/activejob/)

  The job running right now: an encode, a quality analysis, an audio encode, the analysis of an original video or the preparation of a series.

- `struct` [`QueuedJob`](/CodecLab/en/queuedjob/)

  A job waiting in the queue: it starts when those before it have finished.

- `struct` [`PreparedJob`](/CodecLab/en/preparedjob/)

  A job ready to start: how to show it to the user and what to run.

- `struct` [`JobContext`](/CodecLab/en/jobcontext/)

  What the queue makes available to the running job: a way to report stage and progress, the control of the FFmpeg process (with which the queue can pause or terminate it) and the stopwatch, which excludes pauses.

- `struct` [`JobProgressView`](/CodecLab/en/jobprogressview/)

  The progress of the current job (encode, analysis, audio encode, analysis of an original or preparation of a series), with the buttons to pause or cancel it.

- `class` [`JobFactory`](/CodecLab/en/jobfactory/)

  The preparation of the queue's jobs: it is the queue's [`prepare`](/CodecLab/en/jobqueue/#prepare) function.

- `struct` [`SeriesRequest`](/CodecLab/en/seriesrequest/)

  What is needed to prepare a series when its job reaches the head of the queue.

- `enum` [`OutputNaming`](/CodecLab/en/outputnaming/)

  The names of the files produced by the series.

- `struct` [`PartialFileJournal`](/CodecLab/en/partialfilejournal/)

  The partial file that an encode is writing, noted in the app's preferences.

### Library files

- `struct` [`MediaLibraryItem`](/CodecLab/en/medialibraryitem/)

  A Library file: the original video (or audio) from which all the experiments start.

- `struct` [`VideoSummary`](/CodecLab/en/videosummary/)

  The characteristics of the original video that are often needed: resolution, frame rate, bitrate and whether or not it is compressed.

- `enum` [`Bookmark`](/CodecLab/en/bookmark/)

  The creation and resolution of bookmarks: references to a file that macOS can find even if the file is moved or renamed.

- `enum` [`MediaLibraryError`](/CodecLab/en/medialibraryerror/)

  The errors concerning the files of the Library and of the experiments, with an understandable message: for example, an original file moved to a disk that is not connected.

- `enum` [`FileIdentity`](/CodecLab/en/fileidentity/)

  The comparison between two files: it tells whether two locations point to the same file on disk.

- `struct` [`FFprobeDocument`](/CodecLab/en/ffprobedocument/)

  The information about a file read by FFprobe: the tracks it contains and the container.

- `struct` [`FFprobeStream`](/CodecLab/en/ffprobestream/)

  A track of the file (video, audio or other), as described by FFprobe.

- `struct` [`FFprobeFormat`](/CodecLab/en/ffprobeformat/)

  The information about the file's container (MP4, MOV, MKV…): format, duration, size and overall bitrate.

- `struct` [`StreamBitrateAnalysis`](/CodecLab/en/streambitrateanalysis/)

  The bitrate analysis of a track, over the first 60 seconds of the file: constant or variable, with the method used and the measured values.

- `enum` [`StreamBitrateMode`](/CodecLab/en/streambitratemode/)

  Whether a track has a constant (CBR) or variable (VBR) bitrate, or whether it was not possible to establish it.

- `enum` [`StreamBitrateClassificationMethod`](/CodecLab/en/streambitrateclassificationmethod/)

  How the type of bitrate was established: from the frame sizes (exact, only for MPEG audio) or by estimating it from the variability of the bitrate (for all other codecs).

### Analysis of the original video

- `struct` [`SourceAnalysisResult`](/CodecLab/en/sourceanalysisresult/)

  The frame scan of the original file: how many I, P and B frames it contains and their sequence.

- `enum` [`ComplexityProbe`](/CodecLab/en/complexityprobe/)

  The trial encode that measures how hard a video is to compress, in order to choose the bitrates of “Crea serie” (Create series).

- `struct` [`ComplexityMeasurement`](/CodecLab/en/complexitymeasurement/)

  The result of the trial encode on the whole original file, shown in the Library.

- `struct` [`FileFingerprint`](/CodecLab/en/filefingerprint/)

  The fingerprint of a file: size and modification date.

### Experiments and encoding settings

- `struct` [`EncodingExperiment`](/CodecLab/en/encodingexperiment/)

  A video experiment: an original file, the settings with which to encode it and, after the encode, the produced file with its measurements.

- `struct` [`EncodingSettings`](/CodecLab/en/encodingsettings/)

  All the settings of a video encode: codec, profile, encoder, bitrate control, GOP, B-frames, audio and optional clip.

- `enum` [`VideoCodec`](/CodecLab/en/videocodec/)

  The video codecs CodecLab can use: H.264 (also called AVC), the most widespread, and H.265 (HEVC), more recent and efficient.

- `enum` [`VideoProfile`](/CodecLab/en/videoprofile/)

  The encoding profile: the set of compression tools the encoder can use.

- `enum` [`EncodingBackend`](/CodecLab/en/encodingbackend/)

  Where encoding takes place: on the Apple chip's video block (hardware, through VideoToolbox) or on the CPU (software, with x264 and x265).

- `enum` [`EncodingRateControlMode`](/CodecLab/en/encodingratecontrolmode/)

  The way the encoder decides how many bits to use.

- `enum` [`AudioEncodingMode`](/CodecLab/en/audioencodingmode/)

  What to do with the audio track when encoding a video: copy it as is, with no loss and no extra time, or re-encode it in AAC at a chosen bitrate.

- `struct` [`ClipRange`](/CodecLab/en/cliprange/)

  The part of the file to use in the experiments: a start and a duration, in seconds.

- `enum` [`ComparisonSeries`](/CodecLab/en/comparisonseries/)

  The eight encodes of “Crea serie” (Create series): the same codec in hardware and in software, at the same four bitrates.

- `struct` [`CurveKey`](/CodecLab/en/curvekey/)

  The identity of a quality/bitrate curve: everything that distinguishes a configuration, except the value of bitrate, CRF or QP that varies along the curve.

- `enum` [`ExperimentStatus`](/CodecLab/en/experimentstatus/)

  The status of a video or audio experiment: ready, completed or failed.

- `struct` [`EncodingOutputInfo`](/CodecLab/en/encodingoutputinfo/)

  The measurements of the video produced by a successful encode: file size, duration, actual bitrate and time taken.

- `struct` [`AudioExperiment`](/CodecLab/en/audioexperiment/)

  An audio experiment: only the audio track of a file, encoded in AAC at a certain bitrate.

- `enum` [`AudioEncoder`](/CodecLab/en/audioencoder/)

  The two AAC encoders that Audio experiments compares: FFmpeg's internal one and Apple's (AudioToolbox), the same one used by macOS.

- `struct` [`AudioOutputInfo`](/CodecLab/en/audiooutputinfo/)

  The measurements of the .m4a file produced by an audio experiment: size, actual bitrate, duration and encoding time.

### Encoding and external tools

- `struct` [`EncodingService`](/CodecLab/en/encodingservice/)

  The encoding of a video with FFmpeg, according to the settings of an experiment.

- `struct` [`AudioEncodingService`](/CodecLab/en/audioencodingservice/)

  The encoding of a file's audio track in AAC, in an .m4a file: it is the job of Audio experiments.

- `struct` [`EncodingServiceOutput`](/CodecLab/en/encodingserviceoutput/)

  The result of a successful video encode: the measurements of the produced file and, for software encodes, the QP of every frame.

- `enum` [`FFmpegProcessRunner`](/CodecLab/en/ffmpegprocessrunner/)

  The running of FFmpeg and FFprobe as separate processes, with progress, pausing and cancelling.

- `class` [`FFmpegProcessControl`](/CodecLab/en/ffmpegprocesscontrol/)

  The remote control of the running FFmpeg process: it allows it to be suspended, resumed and terminated.

- `struct` [`ProcessExecutionResult`](/CodecLab/en/processexecutionresult/)

  What a finished process wrote (output and error messages) and its exit code.

- `struct` [`FFprobeService`](/CodecLab/en/ffprobeservice/)

  The reading of a file's information with FFprobe: tracks, container, packets and frame types.

- `struct` [`MediaToolService`](/CodecLab/en/mediatoolservice/)

  The check, at launch, that the Mac has everything CodecLab needs.

- `struct` [`MediaToolStatus`](/CodecLab/en/mediatoolstatus/)

  The result of the tool check, shown in the System section: the versions of FFmpeg and FFprobe, the availability of the hardware encoders, of libvmaf and of Apple's AAC, with information about each.

- `enum` [`MediaToolPaths`](/CodecLab/en/mediatoolpaths/)

  Where CodecLab looks for FFmpeg and FFprobe: in the folder where Homebrew installs them on Macs with an Apple chip, `/opt/homebrew/bin`.

- `struct` [`AppError`](/CodecLab/en/apperror/)

  An error with a message ready to be shown to the user, in Italian and without superfluous technical details.

- `protocol` [`MediaServices`](/CodecLab/en/mediaservices/)

  The operations that run FFmpeg or FFprobe, used by [`AppViewModel`](/CodecLab/en/appviewmodel/) and [`JobFactory`](/CodecLab/en/jobfactory/).

- `struct` [`FFmpegServices`](/CodecLab/en/ffmpegservices/)

  The real services, which run FFmpeg and FFprobe.

### Quality analysis

- `struct` [`QualityAnalysisService`](/CodecLab/en/qualityanalysisservice/)

  The quality analysis: the comparison of the encoded video with the original, frame by frame.

- `struct` [`VideoQualityAnalysisResult`](/CodecLab/en/videoqualityanalysisresult/)

  The result of a quality analysis: how faithful the encoded video is to the original.

- `struct` [`QualityAnalysisOutput`](/CodecLab/en/qualityanalysisoutput/)

  The result of an analysis that has just finished: the summary to save in the list of analyses and the per-frame values, to save separately.

- `struct` [`AnalysisFrameData`](/CodecLab/en/analysisframedata/)

  The per-frame values of an analysis, saved in a separate file (see [`FrameDataStore`](/CodecLab/en/framedatastore/)).

- `struct` [`VMAFPlan`](/CodecLab/en/vmafplan/)

  The VMAF model used and the change of resolution, if any, before the calculation.

- `struct` [`VMAFFrameStatistics`](/CodecLab/en/vmafframestatistics/)

  The per-frame VMAF statistics saved in the result: how many values, minimum and worst frame.

- `struct` [`VMAFReport`](/CodecLab/en/vmafreport/)

  The report produced by libvmaf during the analysis: the averages of the metrics and the VMAF of every frame.

- `struct` [`QualityMetricSummary`](/CodecLab/en/qualitymetricsummary/)

  The averages of the three quality metrics over the whole video: VMAF, luma PSNR and SSIM.

- `struct` [`FrameQuantizationSample`](/CodecLab/en/framequantizationsample/)

  The QP (quantization parameter) of a frame, as reported by the software encoder.

- `enum` [`FrameQuantizationParser`](/CodecLab/en/framequantizationparser/)

  The reading of every frame's QP from the data written by the software encoders: x264's debug log and x265's CSV file.

- `enum` [`FrameSizeStatistics`](/CodecLab/en/framesizestatistics/)

  The calculations on the frame sizes of the encoded video: their display order and the bitrate of each second.

- `struct` [`VideoFrameTypeSummary`](/CodecLab/en/videoframetypesummary/)

  How many I, P and B frames a video contains.

### Curves, BD-rate and report

- `struct` [`QualityCurvePoint`](/CodecLab/en/qualitycurvepoint/)

  A point of the quality/bitrate curve: an analyzed encode, with its actual bitrate and the value of the chosen metric.

- `struct` [`QualityCurveGroup`](/CodecLab/en/qualitycurvegroup/)

  The analyses of the same original video and the same clip, with the points of their curves.

- `enum` [`QualityCurveGroupBuilder`](/CodecLab/en/qualitycurvegroupbuilder/)

  The building of the groups of curves from the saved analyses: it groups the analyses by video and clip and, for each experiment, uses the most recent analysis.

- `enum` [`QualityCurveMetric`](/CodecLab/en/qualitycurvemetric/)

  The metric on the vertical axis of the quality/bitrate curve: mean VMAF, mean luma PSNR or mean SSIM.

- `enum` [`BDRate`](/CodecLab/en/bdrate/)

  The BD-rate (Bjøntegaard Delta rate): how much more or less bitrate one configuration needs than another to obtain the same quality.

- `enum` [`QualityInsights`](/CodecLab/en/qualityinsights/)

  The report's two judgments on quality, deliberately simple: the ranking of the configurations by mean VMAF and the best encode among those tried.

- `enum` [`ReportBuilder`](/CodecLab/en/reportbuilder/)

  The writing of the report from the saved data: all the text is composed by CodecLab with the measured values.

- `struct` [`AnalysisReport`](/CodecLab/en/analysisreport/)

  The report on an original file: the summary, in Italian, of all the work done on that file.

- `struct` [`ReportSection`](/CodecLab/en/reportsection/)

  A section of the report (Original file, Video experiments, Quality, Audio): paragraphs written by CodecLab with the measured values and, if needed, a table.

- `struct` [`ReportTable`](/CodecLab/en/reporttable/)

  A table of the report, for example VMAF by target bitrate, with its Markdown version.

### Search

- `enum` [`ExperimentSearch`](/CodecLab/en/experimentsearch/)

  The search in words of Search encodes: it turns a sentence such as «HEVC via hardware su Sintel con VMAF sopra 90» (hardware HEVC on Sintel with VMAF above 90) into a filter ([`ExperimentSearchFilter`](/CodecLab/en/experimentsearchfilter/)).

- `struct` [`ExperimentSearchFilter`](/CodecLab/en/experimentsearchfilter/)

  The filter of Search encodes: the conditions an encode must meet to appear among the results.

### Window sections

- `struct` [`SystemView`](/CodecLab/en/systemview/)

  The System section, the first one you see: what is on the Mac and what CodecLab needs.

- `struct` [`LibraryView`](/CodecLab/en/libraryview/)

  The Library section: the original files to work on.

- `struct` [`SourceDetailView`](/CodecLab/en/sourcedetailview/)

  The details of the file selected in the Library: container, tracks, bitrate and analysis of the original video.

- `struct` [`MediaDetailsView`](/CodecLab/en/mediadetailsview/)

  The information about a file's container and tracks, with the bitrate analysis (constant or variable).

- `struct` [`ExperimentsView`](/CodecLab/en/experimentsview/)

  The Video experiments section: where encodes are prepared and launched.

- `struct` [`AnalysisView`](/CodecLab/en/analysisview/)

  The Quality analysis section: where the results of the analyses are read and the encodes are compared.

- `struct` [`AudioView`](/CodecLab/en/audioview/)

  The Audio experiments section: how much a file's audio track weighs at different AAC bitrates.

- `class` [`AudioPreviewPlayer`](/CodecLab/en/audiopreviewplayer/)

  Plays the .m4a files of the audio experiments and the original files, one at a time.

- `struct` [`ReportView`](/CodecLab/en/reportview/)

  The Reports section: the end point of the work on a file.

- `struct` [`SearchView`](/CodecLab/en/searchview/)

  The Search encodes section: finding encodes by writing what you are looking for, for example «HEVC via hardware con VMAF sopra 90» (hardware HEVC with VMAF above 90).

### Charts and shared components

- `struct` [`QualityCurveChartView`](/CodecLab/en/qualitycurvechartview/)

  The quality/bitrate curve of a video: one line per configuration, one point per encode.

- `struct` [`FrameTimelineView`](/CodecLab/en/frametimelineview/)

  The values of every frame along the video, in charts stacked on the same axis: VMAF, QP (only for software encodes) and frame size or bitrate of each second.

- `struct` [`FrameQuantizationView`](/CodecLab/en/framequantizationview/)

  The QP of software encodes: the average by frame type (I, P, B) and the complete list of values, frame by frame.

- `struct` [`FrameComparisonView`](/CodecLab/en/framecomparisonview/)

  The visual comparison of a frame: original and encoded side by side, to see with your own eyes what VMAF measures.

- `struct` [`FrameComparison`](/CodecLab/en/framecomparison/)

  The same frame of the original and of the encoded video, extracted from the two files and ready for comparison, with its VMAF.

- `struct` [`FrameDetailsReader`](/CodecLab/en/framedetailsreader/)

  Reads the per-frame values of an analysis (VMAF, sizes, types, QP) and passes them to the content.

- `struct` [`LogBitrateAxis`](/CodecLab/en/logbitrateaxis/)

  The bitrate axis of the charts, on a logarithmic scale, with readable intermediate values.

- `struct` [`ChartTooltip`](/CodecLab/en/charttooltip/)

  The box with the information about the point indicated by the pointer in a chart.

- `struct` [`ChartPointerOverlay`](/CodecLab/en/chartpointeroverlay/)

  A transparent layer over a chart, which follows the pointer and the clicks.

- `struct` [`EnlargeChartButton`](/CodecLab/en/enlargechartbutton/)

  The button with two arrows that opens a chart in a separate, larger window.

- `struct` [`QualitySummaryView`](/CodecLab/en/qualitysummaryview/)

  The quality summary in an experiment's tab: the metrics of the latest analysis and the “Vedi analisi” (See analysis) link to the Quality analysis section.

- `struct` [`QualityMetricsRow`](/CodecLab/en/qualitymetricsrow/)

  The three mean metrics of an analysis, side by side.

- `struct` [`QualityMetricView`](/CodecLab/en/qualitymetricview/)

  The value of a quality metric (VMAF, PSNR or SSIM) with its title, as it appears in the tabs.

- `struct` [`MetadataRow`](/CodecLab/en/metadatarow/)

  A “label → value” row of the information tables, for example “Chip → Apple M4” in System.

- `struct` [`FlowLayout`](/CodecLab/en/flowlayout/)

  Lays out the views in rows, wrapping when there is no more space, like the words of a text.

- `struct` [`ChartWindowView`](/CodecLab/en/chartwindowview/)

  The window of an enlarged chart, opened with the “Ingrandisci” (Enlarge) button (or with a click on the curve) in Quality analysis.

- `enum` [`ChartWindowRequest`](/CodecLab/en/chartwindowrequest/)

  The chart to open in a separate window: the quality/bitrate curve of a video or the charts along the video of an analysis.

- `struct` [`QueueToolbarIndicator`](/CodecLab/en/queuetoolbarindicator/)

  The queue indicator in the toolbar, visible from every section while there is a job.

- `struct` [`QueueStatusView`](/CodecLab/en/queuestatusview/)

  The status of the job queue, below the buttons that fill it: “Crea serie” (Create series) and “Crea esperimento” (Create experiment) in Video experiments, “Crea serie audio” (Create audio series) in Audio experiments.

- `struct` [`ClipEditor`](/CodecLab/en/clipeditor/)

  The switch “Usa solo uno spezzone del file” (Use only a clip of the file), with start and duration in seconds.

- `enum` [`MediaValueFormatter`](/CodecLab/en/mediavalueformatter/)

  The writing of durations, sizes and bitrates in the Italian format: “1:05”, “4,9 MB”, “755 kb/s”, “1,2 Mb/s”.

### Saving

- `class` [`JSONStore`](/CodecLab/en/jsonstore/)

  A list of items saved in a JSON file: it is how CodecLab keeps data from one launch to the next.

- `struct` [`PersistenceTransaction`](/CodecLab/en/persistencetransaction/)

  Several saves that all succeed or none does: if one fails, those already done are undone by rewriting the previous content.

- `class` [`FrameDataStore`](/CodecLab/en/framedatastore/)

  The per-frame values, in files separate from the main lists.

- `enum` [`StorageLocation`](/CodecLab/en/storagelocation/)

  Where CodecLab keeps its data.

### Other types

- `struct` [`OutputReplacedError`](/CodecLab/en/outputreplacederror/)

  An error that occurred after the produced file had already been put in the destination, in place of the file that was there, if any.
