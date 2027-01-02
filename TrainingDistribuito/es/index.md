---
title: "TrainingDistribuito"
subtitle: "Redes neuronales en PyTorch"
description: "Entrenamiento distribuido de una BiLSTM para Named Entity Recognition con PyTorch: parameter server, all-reduce y versión Docker. Documentación del código."
---

Entrenamiento distribuido de una red neuronal para la **Named Entity Recognition** (NER):
una BiLSTM entrenada desde cero con PyTorch con el dataset CoNLL-2003, con el entrenamiento
repartido entre varios workers.

## Tres esquemas de comunicación

- **Parameter server síncrono**: el servidor espera los gradientes de todos los workers y hace la media.
- **Parameter server asíncrono**: el servidor actualiza los pesos con cada gradiente recibido, sin esperar a los workers más lentos.
- **All-reduce** con `torch.distributed`: ningún servidor central, los procesos intercambian directamente los gradientes.

## Dos versiones del mismo sistema

- **Local**: servidor y workers son procesos de Python en la misma máquina, conectados por Pipe; es la versión usada para las medidas.
- **Distribuida**: cada nodo es un contenedor Docker con sockets TCP, iniciado con `docker compose`, con gestión de los fallos de los workers (elasticidad) y del servidor (checkpoint).

## Qué se mide

- Tiempo por época, throughput, speedup y eficiencia con 1, 2 y 4 workers.
- Parte del tiempo dedicada al cálculo respecto a la comunicación y la espera.
- Staleness de los gradientes en el modo asíncrono.
- Precisión, exhaustividad y F1 a nivel de entidad, con las métricas oficiales de CoNLL.

## Módulos

- [`allreduce`](/TrainingDistribuito/es/allreduce.html)

  All-reduce (patrón Collective Communication): ningún servidor central.

- [`app`](/TrainingDistribuito/es/app.html)

  Interfaz gráfica para la presentación. Inicio: `streamlit run app.py`

- [`checkpoint`](/TrainingDistribuito/es/checkpoint.html)

  Checkpoint del parameter server: guarda el estado en el disco para poder reanudar después de un fallo.

- [`config`](/TrainingDistribuito/es/config.html)

  Hiperparámetros y constantes del proyecto, definidos en un solo lugar.

- [`dati`](/TrainingDistribuito/es/dati.html)

  Dataset CoNLL-2003: descarga, vocabulario, codificación de las frases en números, sharding.

- [`main`](/TrainingDistribuito/es/main.html)

  Experimentos de entrenamiento distribuido para la NER con CoNLL-2003: medidas, tablas y gráficos.

- [`metriche`](/TrainingDistribuito/es/metriche.html)

  Métricas oficiales de CoNLL: precisión, exhaustividad y F1 a nivel de ENTIDAD.

- [`misure`](/TrainingDistribuito/es/misure.html)

  Medida del tiempo y de la calidad, común a todas las estrategias de entrenamiento.

- [`modello`](/TrainingDistribuito/es/modello.html)

  Modelo BiLSTM para la NER, más las funciones comunes usadas por workers, servidor y all-reduce.

- [`nodo_server`](/TrainingDistribuito/es/nodo_server.html)

  Inicio del parameter server en Docker: los workers se conectan por TCP desde otros contenedores.

- [`nodo_worker`](/TrainingDistribuito/es/nodo_worker.html)

  Inicio de un worker en Docker: se conecta al servidor por TCP y toma su propio shard.

- [`parameter_server`](/TrainingDistribuito/es/parameter_server.html)

  Parameter server: custodia el modelo "oficial" y lo actualiza con los gradientes de los workers.

- [`ps_locale`](/TrainingDistribuito/es/ps_locale.html)

  Inicio del parameter server con los workers en procesos locales, conectados mediante Pipe.

- [`worker`](/TrainingDistribuito/es/worker.html)

  Worker del parameter server: calcula gradientes sobre su propio shard de datos.
