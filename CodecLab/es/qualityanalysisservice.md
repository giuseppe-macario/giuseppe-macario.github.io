---
title: "QualityAnalysisService"
kind: struct
source: "https://github.com/giuseppe-macario/CodecLab/blob/main/CodecLab/Services/QualityAnalysisService.swift#L22-L318"
---

El análisis de calidad: la comparación del vídeo codificado con el original, fotograma a fotograma.

```swift
struct QualityAnalysisService
```

## Descripción general

Cuenta los fotogramas de los dos vídeos, lee los tipos y los tamaños de los fotogramas codificados y calcula con libvmaf las tres métricas: VMAF, PSNR de la luminancia y SSIM. El modelo VMAF y la posible ampliación dependen de la resolución (véase [`VMAFPlan`](/CodecLab/es/vmafplan/)). Extrae también fotogramas sueltos para la comparación visual.

## Métodos

### <a id="analyze(experiment:sourceurl:outputurl:processcontrol:elapsedduration:onstage:onvmafstarted:onprogress:)" href="#analyze(experiment:sourceurl:outputurl:processcontrol:elapsedduration:onstage:onvmafstarted:onprogress:)">`analyze(experiment:sourceURL:outputURL:processControl:elapsedDuration:onStage:onVMAFStarted:onProgress:)`</a>

```swift
func analyze(
    experiment: EncodingExperiment,
    sourceURL: URL,
    outputURL: URL,
    processControl: FFmpegProcessControl,
    elapsedDuration: () -> TimeInterval,
    onStage: (String) -> Void,
    onVMAFStarted: (_ isProgressDeterminate: Bool) -> Void,
    onProgress: @escaping @Sendable (Double) -> Void
) async throws -> QualityAnalysisOutput
```

Analiza la calidad de un experimento codificado.

Los vídeos que caben en el formato 1080p se amplían hasta llenarlo antes del VMAF, como requiere el modelo VMAF v1 a 3H; los vídeos 4K usan el modelo v1 para el 4K. El VMAF se calcula a 10 bits; PSNR y SSIM se quedan siempre en la resolución original.

#### Parámetros

- `experiment`

  El experimento que se va a analizar.

- `sourceURL`

  El archivo original.

- `outputURL`

  El archivo codificado.

- `processControl`

  El control para pausar y cancelar, válido para todos los procesos del análisis.

- `elapsedDuration`

  Devuelve el tiempo de trabajo transcurrido, sin contar las pausas.

- `onStage`

  Se llama al inicio de cada fase, con la descripción que hay que mostrar.

- `onVMAFStarted`

  Se llama al inicio del cálculo del VMAF, el paso más largo; indica si el progreso se podrá medir.

- `onProgress`

  Se llama con el progreso del cálculo del VMAF (0–1), desde un hilo secundario.

#### Devuelve

El resumen y los valores de cada fotograma.

#### Errores

[`AppError`](/CodecLab/es/apperror/) si un archivo no tiene vídeo o si FFmpeg falla; `CancellationError` si el análisis se cancela.

## Métodos de tipo

### <a id="extractframe(from:index:clip:)" href="#extractframe(from:index:clip:)">`extractFrame(from:index:clip:)`</a>

```swift
static func extractFrame(
    from url: URL,
    index: Int,
    clip: ClipRange?
) async throws -> Data
```

Extrae un fotograma como imagen PNG.

#### Parámetros

- `url`

  El archivo de vídeo.

- `index`

  El número del fotograma, contado desde el inicio del vídeo o del fragmento, como en libvmaf.

- `clip`

  El fragmento desde el que contar; `nil` para el archivo entero.

#### Devuelve

Los datos de la imagen PNG.

#### Errores

[`AppError`](/CodecLab/es/apperror/) si FFmpeg no devuelve el fotograma.

## Véase también

### Análisis de calidad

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
