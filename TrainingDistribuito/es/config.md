---
title: "config"
---

Hiperparámetros y constantes del proyecto, definidos en un solo lugar.

Todos los demás módulos importan de aquí los valores predeterminados: para cambiar, por ejemplo, la tasa de aprendizaje en todo el proyecto basta con modificarla en este archivo. Los valores se pueden sustituir de todos modos desde la línea de comandos (véase [`main.py`](/TrainingDistribuito/es/main.html)).

## <a id="EPOCHE" href="#EPOCHE">`EPOCHE`</a>

[Código fuente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/config.py#L8-L8)

```python
EPOCHE = 5
```

Número de pasadas completas por las frases de entrenamiento.

## <a id="BATCH" href="#BATCH">`BATCH`</a>

[Código fuente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/config.py#L11-L11)

```python
BATCH = 64
```

Batch GLOBAL: frases usadas en cada actualización de los pesos. Con N workers, cada uno procesa BATCH/N frases por paso, así el total se mantiene constante.

## <a id="LR" href="#LR">`LR`</a>

[Código fuente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/config.py#L15-L15)

```python
LR = 0.01
```

Tasa de aprendizaje (learning rate) del optimizador Adam.

## <a id="VALUTAZIONI_PER_EPOCA" href="#VALUTAZIONI_PER_EPOCA">`VALUTAZIONI_PER_EPOCA`</a>

[Código fuente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/config.py#L18-L18)

```python
VALUTAZIONI_PER_EPOCA = 2
```

Cuántas veces por época se mide el F1 en validación (puntos de las curvas).

## <a id="PORTA" href="#PORTA">`PORTA`</a>

[Código fuente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/config.py#L21-L21)

```python
PORTA = 6000
```

Puerto TCP en el que el parameter server espera a los workers (versión Docker).

## <a id="CHIAVE" href="#CHIAVE">`CHIAVE`</a>

[Código fuente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/config.py#L24-L24)

```python
CHIAVE = b"parameter-server"
```

Clave de autenticación de las conexiones de red: solo quien la conoce puede conectarse.
