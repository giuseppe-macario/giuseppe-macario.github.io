---
title: "CodecLab"
subtitle: "Codificación de vídeo en Mac"
permalink: "/CodecLab/es/"
kind: app
---

Un laboratorio para Mac que codifica vídeo en H.264 y HEVC, mide la calidad de las codificaciones y explica los resultados en un informe.

## Descripción general

Comprimir un vídeo significa elegir: con qué códec (H.264 o HEVC), con qué codificador (el bloque de vídeo del chip de Apple, rápido, o bien x264 y x265 en la CPU, lentos pero más eficientes) y con cuántos bits por segundo. Cada elección cambia la calidad, el tamaño del archivo y el tiempo de codificación. CodecLab sirve para ver estas diferencias con números, sobre el mismo vídeo, en lugar de adivinarlas.

La app hace cuatro cosas:

- **Codifica** el mismo vídeo con configuraciones distintas, una a una, en una cola de trabajos que se puede pausar o cancelar. Con «Crea serie» (Crear serie) prepara por sí sola hasta ocho codificaciones, suficientes para una comparación completa entre hardware y software.
- **Mide** la calidad de cada codificación comparándola con el original fotograma a fotograma, con tres métricas: VMAF, que estima la calidad percibida por un espectador (modelo VMAF v1 de Netflix, calculado a 10 bits), PSNR y SSIM.
- **Muestra** los resultados en gráficos: la curva calidad/bitrate de cada configuración, el BD-rate (cuánto bitrate ahorra una configuración respecto a otra, a igual calidad), y el VMAF, el QP y el tamaño de cada fotograma a lo largo del vídeo.
- **Escribe** un informe para cada archivo original: los hechos medidos, una clasificación por VMAF medio y la mejor codificación entre las probadas, elegida con un criterio declarado.

CodecLab no procesa los vídeos por sí solo: se apoya en FFmpeg y FFprobe, instalados con Homebrew. FFprobe lee las características de los archivos. FFmpeg ejecuta las codificaciones por software, con x264 y x265, y los análisis de calidad, con libvmaf; en las codificaciones por hardware, en cambio, hace de intermediario hacia VideoToolbox, es decir, el bloque de vídeo del chip de Apple, que realiza el trabajo propiamente dicho (lo mismo vale para el codificador AAC de Apple, AudioToolbox). CodecLab prepara los comandos, los ejecuta en cola y lee sus resultados.

### Cómo se usa

1. En **Sistema** se comprueba que FFmpeg, FFprobe, libvmaf y los codificadores por hardware estén disponibles.
2. En **Libreria** (Biblioteca) se añade un archivo de vídeo (o audio): CodecLab lee su contenedor, sus pistas y su bitrate. Con «Avvia analisi» (Iniciar análisis) examina el vídeo original: la estructura de los fotogramas I, P y B y el bitrate de una codificación de prueba.
3. En **Esperimenti video** (Experimentos de vídeo) se elige el archivo y se crea una serie hardware / software, o bien experimentos sueltos con los ajustes que se quieran. Las codificaciones y los análisis se inician en cola.
4. En **Analisi qualità** (Análisis de calidad) se leen las curvas, el BD-rate y los gráficos de cada codificación, y se comparan a ojo sus fotogramas con el original.
5. En **Relazioni** (Informes) se lee el resumen del trabajo sobre un archivo, que se puede copiar o guardar en Markdown.

**Esperimenti audio** (Experimentos de audio) mide en cambio el peso de la pista de audio a distintos bitrates AAC, y **Cerca codifiche** (Buscar codificaciones) encuentra las codificaciones a partir de una frase escrita en italiano, por ejemplo «HEVC via hardware con VMAF sopra 90» (HEVC por hardware con VMAF superior a 90).

### Requisitos

- macOS 26 o posterior, en un Mac con chip de Apple.
- FFmpeg y FFprobe de Homebrew, en `/opt/homebrew/bin`, con libvmaf y sus modelos VMAF v1 para el análisis de calidad.
- Apple Intelligence es opcional y debe estar activada en macOS.

### Cómo está organizado el código

El proyecto está dividido en cuatro carpetas, que corresponden a los temas de más abajo:

- **App**: el punto de entrada y el estado de la app, dividido en partes pequeñas: [`AppViewModel`](/CodecLab/es/appviewmodel/) (lo que las vistas leen y piden), [`ToolStatus`](/CodecLab/es/toolstatus/) (las herramientas), [`LibraryStore`](/CodecLab/es/librarystore/) (los archivos originales), [`ExperimentRecords`](/CodecLab/es/experimentrecords/) (experimentos y resultados), [`JobQueue`](/CodecLab/es/jobqueue/) (la cola) y [`JobFactory`](/CodecLab/es/jobfactory/) (la preparación de los trabajos).
- **Models**: los datos, es decir, archivos de la Biblioteca, experimentos, ajustes de codificación y resultados de los análisis.
- **Services**: el trabajo propiamente dicho, es decir, la ejecución de FFmpeg y FFprobe, la lectura de sus resultados, los cálculos (BD-rate, clasificación, informe, búsqueda) y el guardado.
- **Views**: las secciones de la ventana y los gráficos.

Las vistas nunca ejecutan FFmpeg directamente: se lo piden a [`AppViewModel`](/CodecLab/es/appviewmodel/), que comprueba que la operación sea posible y la confía al componente adecuado. Todo el trabajo que decodifica o codifica un vídeo entero (codificaciones, análisis de calidad, análisis del original, codificación de prueba de las series) pasa por la cola, un trabajo cada vez, para que los tiempos medidos sigan siendo comparables y cada trabajo se pueda pausar o cancelar. Fuera de la cola quedan solo las lecturas breves: la información de un archivo, el bitrate de los primeros 60 segundos y la extracción de un fotograma para comparar.

Las operaciones que ejecutan FFmpeg están descritas por un único protocolo ([`MediaServices`](/CodecLab/es/mediaservices/)): la app usa las reales ([`FFmpegServices`](/CodecLab/es/ffmpegservices/)) y las pruebas de los flujos, un servicio ficticio. Los cálculos sobre los resultados son funciones sin estado, verificadas por las pruebas.

### Cómo se guardan los datos

Los datos están en `~/Library/Application Support/CodecLab`: un archivo JSON para la Biblioteca, uno para los experimentos de vídeo, uno para los análisis y uno para los experimentos de audio ([`JSONStore`](/CodecLab/es/jsonstore/)). Cada archivo contiene el número de versión del formato; los de versiones anteriores se convierten al iniciar, conservando una copia del original. Los valores de cada fotograma (VMAF, tamaños, tipos, QP), que son la parte pesada, están en archivos aparte en la carpeta `FrameData` ([`FrameDataStore`](/CodecLab/es/framedatastore/)) y se leen solo cuando un gráfico los muestra. Las operaciones que afectan a varios archivos, como quitar un archivo de la Biblioteca con sus experimentos, guardan todo o nada ([`PersistenceTransaction`](/CodecLab/es/persistencetransaction/)).

## Temas

### La app y su estado

- `struct` [`CodecLabApp`](/CodecLab/es/codeclabapp/)

  El punto de entrada de CodecLab: abre la ventana principal y, a petición, las ventanas de los gráficos ampliados.

- `struct` [`ContentView`](/CodecLab/es/contentview/)

  La ventana principal: a la izquierda la barra lateral con las secciones, a la derecha la sección elegida.

- `enum` [`ContentSection`](/CodecLab/es/contentsection/)

  Las secciones de la barra lateral, en el orden en que se trabaja.

- `class` [`AppViewModel`](/CodecLab/es/appviewmodel/)

  El punto de encuentro entre la interfaz y el resto de la app.

- `class` [`ToolStatus`](/CodecLab/es/toolstatus/)

  Lo que hay en el Mac: las versiones de FFmpeg y FFprobe y los componentes que CodecLab necesita.

- `class` [`LibraryStore`](/CodecLab/es/librarystore/)

  Los archivos originales de la Biblioteca, guardados en `MediaLibrary.json`.

- `class` [`ExperimentRecords`](/CodecLab/es/experimentrecords/)

  Los experimentos y sus resultados, guardados en `EncodingExperiments.json`, `QualityAnalysis.json` y `AudioExperiments.json`, más los valores por fotograma ([`FrameDataStore`](/CodecLab/es/framedatastore/)).

### La cola de trabajos

- `class` [`JobQueue`](/CodecLab/es/jobqueue/)

  La cola de trabajos de FFmpeg: ejecuta un trabajo cada vez, en el orden en que se han pedido.

- `class` [`ActiveJob`](/CodecLab/es/activejob/)

  El trabajo en ejecución en este momento: una codificación, un análisis de calidad, una codificación de audio, el análisis de un vídeo original o la preparación de una serie.

- `struct` [`QueuedJob`](/CodecLab/es/queuedjob/)

  Un trabajo en espera en la cola: empieza cuando los anteriores han terminado.

- `struct` [`PreparedJob`](/CodecLab/es/preparedjob/)

  Un trabajo listo para empezar: cómo mostrarlo al usuario y qué ejecutar.

- `struct` [`JobContext`](/CodecLab/es/jobcontext/)

  Lo que la cola pone a disposición del trabajo en ejecución: la manera de comunicar fase y progreso, el control del proceso FFmpeg (con el que la cola puede pausarlo o terminarlo) y el cronómetro, que excluye las pausas.

- `struct` [`JobProgressView`](/CodecLab/es/jobprogressview/)

  El progreso del trabajo en curso (codificación, análisis, codificación de audio, análisis de un original o preparación de una serie), con los botones para pausarlo o cancelarlo.

- `class` [`JobFactory`](/CodecLab/es/jobfactory/)

  La preparación de los trabajos de la cola: es la función [`prepare`](/CodecLab/es/jobqueue/#prepare) de la cola.

- `struct` [`SeriesRequest`](/CodecLab/es/seriesrequest/)

  Lo que hace falta para preparar una serie cuando su trabajo llega al frente de la cola.

- `enum` [`OutputNaming`](/CodecLab/es/outputnaming/)

  Los nombres de los archivos producidos por las series.

- `struct` [`PartialFileJournal`](/CodecLab/es/partialfilejournal/)

  El archivo parcial que una codificación está escribiendo, anotado en las preferencias de la app.

### Archivos de la Biblioteca

- `struct` [`MediaLibraryItem`](/CodecLab/es/medialibraryitem/)

  Un archivo de la Biblioteca: el vídeo (o el audio) original del que parten todos los experimentos.

- `struct` [`VideoSummary`](/CodecLab/es/videosummary/)

  Las características del vídeo original que se necesitan a menudo: resolución, velocidad de fotogramas, bitrate y si está comprimido o no.

- `enum` [`Bookmark`](/CodecLab/es/bookmark/)

  La creación y la resolución de los marcadores: referencias a un archivo que macOS sabe encontrar aunque el archivo se mueva o cambie de nombre.

- `enum` [`MediaLibraryError`](/CodecLab/es/medialibraryerror/)

  Los errores relativos a los archivos de la Biblioteca y de los experimentos, con un mensaje comprensible: por ejemplo, un archivo original movido a un disco no conectado.

- `enum` [`FileIdentity`](/CodecLab/es/fileidentity/)

  La comparación entre dos archivos: dice si dos ubicaciones indican el mismo archivo en el disco.

- `struct` [`FFprobeDocument`](/CodecLab/es/ffprobedocument/)

  La información de un archivo leída por FFprobe: las pistas que contiene y el contenedor.

- `struct` [`FFprobeStream`](/CodecLab/es/ffprobestream/)

  Una pista del archivo (vídeo, audio u otra), tal como la describe FFprobe.

- `struct` [`FFprobeFormat`](/CodecLab/es/ffprobeformat/)

  La información del contenedor del archivo (MP4, MOV, MKV…): formato, duración, tamaño y bitrate total.

- `struct` [`StreamBitrateAnalysis`](/CodecLab/es/streambitrateanalysis/)

  El análisis del bitrate de una pista, en los primeros 60 segundos del archivo: constante o variable, con el método usado y los valores medidos.

- `enum` [`StreamBitrateMode`](/CodecLab/es/streambitratemode/)

  Si una pista tiene un bitrate constante (CBR) o variable (VBR), o si no ha sido posible determinarlo.

- `enum` [`StreamBitrateClassificationMethod`](/CodecLab/es/streambitrateclassificationmethod/)

  Cómo se ha determinado el tipo de bitrate: por los tamaños de las tramas (preciso, solo para el audio MPEG) o estimándolo por la variabilidad del bitrate (para todos los demás códecs).

### Análisis del vídeo original

- `struct` [`SourceAnalysisResult`](/CodecLab/es/sourceanalysisresult/)

  El examen de los fotogramas del archivo original: cuántos I, P y B contiene y su secuencia.

- `enum` [`ComplexityProbe`](/CodecLab/es/complexityprobe/)

  La codificación de prueba que mide lo difícil que es comprimir un vídeo, para elegir los bitrates de «Crea serie» (Crear serie).

- `struct` [`ComplexityMeasurement`](/CodecLab/es/complexitymeasurement/)

  El resultado de la codificación de prueba sobre todo el archivo original, mostrado en la Biblioteca.

- `struct` [`FileFingerprint`](/CodecLab/es/filefingerprint/)

  La huella de un archivo: tamaño y fecha de modificación.

### Experimentos y ajustes de codificación

- `struct` [`EncodingExperiment`](/CodecLab/es/encodingexperiment/)

  Un experimento de vídeo: un archivo original, los ajustes con los que codificarlo y, después de la codificación, el archivo producido con sus medidas.

- `struct` [`EncodingSettings`](/CodecLab/es/encodingsettings/)

  Todos los ajustes de una codificación de vídeo: códec, perfil, codificador, control del bitrate, GOP, fotogramas B, audio y fragmento opcional.

- `enum` [`VideoCodec`](/CodecLab/es/videocodec/)

  Los códecs de vídeo que CodecLab sabe usar: H.264 (también llamado AVC), el más extendido, y H.265 (HEVC), más reciente y eficiente.

- `enum` [`VideoProfile`](/CodecLab/es/videoprofile/)

  El perfil de codificación: el conjunto de herramientas de compresión que el codificador puede usar.

- `enum` [`EncodingBackend`](/CodecLab/es/encodingbackend/)

  Dónde se realiza la codificación: en el bloque de vídeo del chip de Apple (hardware, mediante VideoToolbox) o en la CPU (software, con x264 y x265).

- `enum` [`EncodingRateControlMode`](/CodecLab/es/encodingratecontrolmode/)

  La manera en que el codificador decide cuántos bits usar.

- `enum` [`AudioEncodingMode`](/CodecLab/es/audioencodingmode/)

  Qué hacer con la pista de audio al codificar un vídeo: copiarla tal cual, sin pérdida ni tiempo adicional, o bien recodificarla en AAC a un bitrate elegido.

- `struct` [`ClipRange`](/CodecLab/es/cliprange/)

  La parte del archivo que se usa en los experimentos: un inicio y una duración, en segundos.

- `enum` [`ComparisonSeries`](/CodecLab/es/comparisonseries/)

  Las ocho codificaciones de «Crea serie» (Crear serie): el mismo códec por hardware y por software, a los mismos cuatro bitrates.

- `struct` [`CurveKey`](/CodecLab/es/curvekey/)

  La identidad de una curva calidad/bitrate: todo lo que distingue una configuración, excepto el valor de bitrate, CRF o QP que varía a lo largo de la curva.

- `enum` [`ExperimentStatus`](/CodecLab/es/experimentstatus/)

  El estado de un experimento de vídeo o audio: listo, completado o fallido.

- `struct` [`EncodingOutputInfo`](/CodecLab/es/encodingoutputinfo/)

  Las medidas del vídeo producido por una codificación lograda: tamaño del archivo, duración, bitrate efectivo y tiempo empleado.

- `struct` [`AudioExperiment`](/CodecLab/es/audioexperiment/)

  Un experimento de audio: solo la pista de audio de un archivo, codificada en AAC a un bitrate determinado.

- `enum` [`AudioEncoder`](/CodecLab/es/audioencoder/)

  Los dos codificadores AAC que compara Experimentos de audio: el interno de FFmpeg y el de Apple (AudioToolbox), el mismo que usa macOS.

- `struct` [`AudioOutputInfo`](/CodecLab/es/audiooutputinfo/)

  Las medidas del archivo .m4a producido por un experimento de audio: tamaño, bitrate efectivo, duración y tiempo de codificación.

### Codificación y herramientas externas

- `struct` [`EncodingService`](/CodecLab/es/encodingservice/)

  La codificación de un vídeo con FFmpeg, según los ajustes de un experimento.

- `struct` [`AudioEncodingService`](/CodecLab/es/audioencodingservice/)

  La codificación de la pista de audio de un archivo en AAC, en un archivo .m4a: es el trabajo de Experimentos de audio.

- `struct` [`EncodingServiceOutput`](/CodecLab/es/encodingserviceoutput/)

  El resultado de una codificación de vídeo lograda: las medidas del archivo producido y, para las codificaciones por software, el QP de cada fotograma.

- `enum` [`FFmpegProcessRunner`](/CodecLab/es/ffmpegprocessrunner/)

  La ejecución de FFmpeg y FFprobe como procesos separados, con progreso, pausa y cancelación.

- `class` [`FFmpegProcessControl`](/CodecLab/es/ffmpegprocesscontrol/)

  El mando a distancia del proceso FFmpeg en ejecución: permite suspenderlo, reanudarlo y terminarlo.

- `struct` [`ProcessExecutionResult`](/CodecLab/es/processexecutionresult/)

  Lo que ha escrito un proceso terminado (salida y mensajes de error) y su código de salida.

- `struct` [`FFprobeService`](/CodecLab/es/ffprobeservice/)

  La lectura de la información de un archivo con FFprobe: pistas, contenedor, paquetes y tipos de fotograma.

- `struct` [`MediaToolService`](/CodecLab/es/mediatoolservice/)

  La verificación, al iniciar, de que el Mac tiene todo lo que CodecLab necesita.

- `struct` [`MediaToolStatus`](/CodecLab/es/mediatoolstatus/)

  El resultado de la verificación de las herramientas, mostrado en la sección Sistema: las versiones de FFmpeg y FFprobe, la disponibilidad de los codificadores por hardware, de libvmaf y del AAC de Apple, con información sobre cada uno.

- `enum` [`MediaToolPaths`](/CodecLab/es/mediatoolpaths/)

  Dónde busca CodecLab FFmpeg y FFprobe: en la carpeta en la que los instala Homebrew en los Mac con chip de Apple, `/opt/homebrew/bin`.

- `struct` [`AppError`](/CodecLab/es/apperror/)

  Un error con un mensaje ya listo para mostrarlo al usuario, en italiano y sin detalles técnicos superfluos.

- `protocol` [`MediaServices`](/CodecLab/es/mediaservices/)

  Las operaciones que ejecutan FFmpeg o FFprobe, usadas por [`AppViewModel`](/CodecLab/es/appviewmodel/) y [`JobFactory`](/CodecLab/es/jobfactory/).

- `struct` [`FFmpegServices`](/CodecLab/es/ffmpegservices/)

  Los servicios reales, que ejecutan FFmpeg y FFprobe.

### Análisis de calidad

- `struct` [`QualityAnalysisService`](/CodecLab/es/qualityanalysisservice/)

  El análisis de calidad: la comparación del vídeo codificado con el original, fotograma a fotograma.

- `struct` [`VideoQualityAnalysisResult`](/CodecLab/es/videoqualityanalysisresult/)

  El resultado de un análisis de calidad: cuán fiel es el vídeo codificado al original.

- `struct` [`QualityAnalysisOutput`](/CodecLab/es/qualityanalysisoutput/)

  El resultado de un análisis recién terminado: el resumen que se guarda en la lista de los análisis y los valores de cada fotograma, que se guardan aparte.

- `struct` [`AnalysisFrameData`](/CodecLab/es/analysisframedata/)

  Los valores de cada fotograma de un análisis, guardados en un archivo aparte (véase [`FrameDataStore`](/CodecLab/es/framedatastore/)).

- `struct` [`VMAFPlan`](/CodecLab/es/vmafplan/)

  El modelo VMAF usado y el posible cambio de resolución antes del cálculo.

- `struct` [`VMAFFrameStatistics`](/CodecLab/es/vmafframestatistics/)

  Las estadísticas del VMAF por fotograma guardadas en el resultado: cuántos valores, mínimo y peor fotograma.

- `struct` [`VMAFReport`](/CodecLab/es/vmafreport/)

  El informe producido por libvmaf durante el análisis: las medias de las métricas y el VMAF de cada fotograma.

- `struct` [`QualityMetricSummary`](/CodecLab/es/qualitymetricsummary/)

  Las medias de las tres métricas de calidad en todo el vídeo: VMAF, PSNR de la luminancia y SSIM.

- `struct` [`FrameQuantizationSample`](/CodecLab/es/framequantizationsample/)

  El QP (parámetro de cuantización) de un fotograma, tal como lo indica el codificador por software.

- `enum` [`FrameQuantizationParser`](/CodecLab/es/framequantizationparser/)

  La lectura del QP de cada fotograma a partir de los datos escritos por los codificadores por software: el registro de depuración de x264 y el archivo CSV de x265.

- `enum` [`FrameSizeStatistics`](/CodecLab/es/framesizestatistics/)

  Los cálculos sobre los tamaños de los fotogramas del vídeo codificado: su orden de visualización y el bitrate de cada segundo.

- `struct` [`VideoFrameTypeSummary`](/CodecLab/es/videoframetypesummary/)

  Cuántos fotogramas I, P y B contiene un vídeo.

### Curvas, BD-rate e informe

- `struct` [`QualityCurvePoint`](/CodecLab/es/qualitycurvepoint/)

  Un punto de la curva calidad/bitrate: una codificación analizada, con su bitrate efectivo y el valor de la métrica elegida.

- `struct` [`QualityCurveGroup`](/CodecLab/es/qualitycurvegroup/)

  Los análisis de un mismo vídeo original y del mismo fragmento, con los puntos de sus curvas.

- `enum` [`QualityCurveGroupBuilder`](/CodecLab/es/qualitycurvegroupbuilder/)

  La construcción de los grupos de curvas a partir de los análisis guardados: agrupa los análisis por vídeo y fragmento y, para cada experimento, usa el análisis más reciente.

- `enum` [`QualityCurveMetric`](/CodecLab/es/qualitycurvemetric/)

  La métrica del eje vertical de la curva calidad/bitrate: VMAF medio, PSNR medio de la luminancia o SSIM medio.

- `enum` [`BDRate`](/CodecLab/es/bdrate/)

  El BD-rate (Bjøntegaard Delta rate): cuánto bitrate de más o de menos necesita una configuración respecto a otra para obtener la misma calidad.

- `enum` [`QualityInsights`](/CodecLab/es/qualityinsights/)

  Los dos juicios del informe sobre la calidad, deliberadamente sencillos: la clasificación de las configuraciones por VMAF medio y la mejor codificación entre las probadas.

- `enum` [`ReportBuilder`](/CodecLab/es/reportbuilder/)

  La redacción del informe a partir de los datos guardados: todo el texto lo compone CodecLab con los valores medidos.

- `struct` [`AnalysisReport`](/CodecLab/es/analysisreport/)

  El informe sobre un archivo original: el resumen, en italiano, de todo el trabajo hecho con ese archivo.

- `struct` [`ReportSection`](/CodecLab/es/reportsection/)

  Una sección del informe (Archivo original, Experimentos de vídeo, Calidad, Audio): párrafos escritos por CodecLab con los valores medidos y, si hace falta, una tabla.

- `struct` [`ReportTable`](/CodecLab/es/reporttable/)

  Una tabla del informe, por ejemplo el VMAF por bitrate objetivo, con su versión en Markdown.

### Búsqueda

- `enum` [`ExperimentSearch`](/CodecLab/es/experimentsearch/)

  La búsqueda con palabras de Buscar codificaciones: transforma una frase como «HEVC via hardware su Sintel con VMAF sopra 90» (HEVC por hardware en Sintel con VMAF superior a 90) en un filtro ([`ExperimentSearchFilter`](/CodecLab/es/experimentsearchfilter/)).

- `struct` [`ExperimentSearchFilter`](/CodecLab/es/experimentsearchfilter/)

  El filtro de Buscar codificaciones: las condiciones que debe cumplir una codificación para aparecer entre los resultados.

### Secciones de la ventana

- `struct` [`SystemView`](/CodecLab/es/systemview/)

  La sección Sistema, la primera que se ve: qué hay en el Mac y qué necesita CodecLab.

- `struct` [`LibraryView`](/CodecLab/es/libraryview/)

  La sección Biblioteca: los archivos originales con los que trabajar.

- `struct` [`SourceDetailView`](/CodecLab/es/sourcedetailview/)

  El detalle del archivo seleccionado en la Biblioteca: contenedor, pistas, bitrate y análisis del vídeo original.

- `struct` [`MediaDetailsView`](/CodecLab/es/mediadetailsview/)

  La información del contenedor y las pistas de un archivo, con el análisis del bitrate (constante o variable).

- `struct` [`ExperimentsView`](/CodecLab/es/experimentsview/)

  La sección Experimentos de vídeo: donde se preparan y se lanzan las codificaciones.

- `struct` [`AnalysisView`](/CodecLab/es/analysisview/)

  La sección Análisis de calidad: donde se leen los resultados de los análisis y se comparan las codificaciones.

- `struct` [`AudioView`](/CodecLab/es/audioview/)

  La sección Experimentos de audio: cuánto pesa la pista de audio de un archivo a distintos bitrates AAC.

- `class` [`AudioPreviewPlayer`](/CodecLab/es/audiopreviewplayer/)

  Reproduce los archivos .m4a de los experimentos de audio y los archivos originales, uno cada vez.

- `struct` [`ReportView`](/CodecLab/es/reportview/)

  La sección Informes: el punto de llegada del trabajo sobre un archivo.

- `struct` [`SearchView`](/CodecLab/es/searchview/)

  La sección Buscar codificaciones: encontrar las codificaciones escribiendo lo que se busca, por ejemplo «HEVC via hardware con VMAF sopra 90» (HEVC por hardware con VMAF superior a 90).

### Gráficos y componentes compartidos

- `struct` [`QualityCurveChartView`](/CodecLab/es/qualitycurvechartview/)

  La curva calidad/bitrate de un vídeo: una línea por configuración, un punto por codificación.

- `struct` [`FrameTimelineView`](/CodecLab/es/frametimelineview/)

  Los valores de cada fotograma a lo largo del vídeo, en gráficos apilados sobre el mismo eje: VMAF, QP (solo para las codificaciones por software) y tamaño de los fotogramas o bitrate de cada segundo.

- `struct` [`FrameQuantizationView`](/CodecLab/es/framequantizationview/)

  El QP de las codificaciones por software: la media por tipo de fotograma (I, P, B) y la lista completa de los valores, fotograma a fotograma.

- `struct` [`FrameComparisonView`](/CodecLab/es/framecomparisonview/)

  La comparación visual de un fotograma: original y codificado uno al lado del otro, para ver con los propios ojos qué mide el VMAF.

- `struct` [`FrameComparison`](/CodecLab/es/framecomparison/)

  El mismo fotograma del original y del vídeo codificado, extraído de los dos archivos y listo para la comparación, con su VMAF.

- `struct` [`FrameDetailsReader`](/CodecLab/es/framedetailsreader/)

  Lee los valores por fotograma de un análisis (VMAF, tamaños, tipos, QP) y los pasa al contenido.

- `struct` [`LogBitrateAxis`](/CodecLab/es/logbitrateaxis/)

  El eje de los bitrates de los gráficos, en escala logarítmica, con valores intermedios legibles.

- `struct` [`ChartTooltip`](/CodecLab/es/charttooltip/)

  El recuadro con la información del punto señalado por el puntero en un gráfico.

- `struct` [`ChartPointerOverlay`](/CodecLab/es/chartpointeroverlay/)

  Una capa transparente sobre un gráfico, que sigue el puntero y los clics.

- `struct` [`EnlargeChartButton`](/CodecLab/es/enlargechartbutton/)

  El botón con las dos flechas que abre un gráfico en una ventana aparte, más grande.

- `struct` [`QualitySummaryView`](/CodecLab/es/qualitysummaryview/)

  El resumen de la calidad en la ficha de un experimento: las métricas del último análisis y el enlace «Vedi analisi» (Ver análisis) a la sección Análisis de calidad.

- `struct` [`QualityMetricsRow`](/CodecLab/es/qualitymetricsrow/)

  Las tres métricas medias de un análisis, una junto a otra.

- `struct` [`QualityMetricView`](/CodecLab/es/qualitymetricview/)

  El valor de una métrica de calidad (VMAF, PSNR o SSIM) con su título, tal como aparece en las fichas.

- `struct` [`MetadataRow`](/CodecLab/es/metadatarow/)

  Una fila «etiqueta → valor» de las tablas de información, por ejemplo «Chip → Apple M4» en Sistema.

- `struct` [`FlowLayout`](/CodecLab/es/flowlayout/)

  Dispone las vistas en filas, pasando a la siguiente cuando ya no hay espacio, como las palabras de un texto.

- `struct` [`ChartWindowView`](/CodecLab/es/chartwindowview/)

  La ventana de un gráfico ampliado, abierta con el botón «Ingrandisci» (Ampliar) (o con un clic en la curva) en Análisis de calidad.

- `enum` [`ChartWindowRequest`](/CodecLab/es/chartwindowrequest/)

  El gráfico que se abre en una ventana aparte: la curva calidad/bitrate de un vídeo o los gráficos a lo largo del vídeo de un análisis.

- `struct` [`QueueToolbarIndicator`](/CodecLab/es/queuetoolbarindicator/)

  El indicador de la cola en la barra de herramientas, visible desde cualquier sección mientras hay un trabajo.

- `struct` [`QueueStatusView`](/CodecLab/es/queuestatusview/)

  El estado de la cola de trabajos, debajo de los botones que la llenan: «Crea serie» (Crear serie) y «Crea esperimento» (Crear experimento) en Experimentos de vídeo, «Crea serie audio» (Crear serie de audio) en Experimentos de audio.

- `struct` [`ClipEditor`](/CodecLab/es/clipeditor/)

  El interruptor «Usa solo uno spezzone del file» (Usar solo un fragmento del archivo), con inicio y duración en segundos.

- `enum` [`MediaValueFormatter`](/CodecLab/es/mediavalueformatter/)

  La escritura de duraciones, tamaños y bitrates en el formato italiano: «1:05», «4,9 MB», «755 kb/s», «1,2 Mb/s».

### Guardado

- `class` [`JSONStore`](/CodecLab/es/jsonstore/)

  Una lista de elementos guardada en un archivo JSON: es la manera en que CodecLab conserva los datos entre un inicio y otro.

- `struct` [`PersistenceTransaction`](/CodecLab/es/persistencetransaction/)

  Varios guardados que tienen éxito todos o ninguno: si uno falla, los ya hechos se deshacen reescribiendo el contenido anterior.

- `class` [`FrameDataStore`](/CodecLab/es/framedatastore/)

  Los valores de cada fotograma, en archivos separados de las listas principales.

- `enum` [`StorageLocation`](/CodecLab/es/storagelocation/)

  Dónde conserva CodecLab sus datos.

### Otros tipos

- `struct` [`OutputReplacedError`](/CodecLab/es/outputreplacederror/)

  Un error ocurrido después de que el archivo producido ya se hubiera puesto en el destino, en lugar del archivo que había, si lo había.
