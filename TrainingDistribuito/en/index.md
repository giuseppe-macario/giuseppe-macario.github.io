---
title: "TrainingDistribuito"
subtitle: "Neural networks in PyTorch"
description: "Distributed training of a BiLSTM for Named Entity Recognition with PyTorch: parameter server, all-reduce and a Docker version. Code documentation."
---

Distributed training of a neural network for **Named Entity Recognition** (NER):
a BiLSTM trained from scratch with PyTorch on the CoNLL-2003 dataset, with the training
split among several workers.

## Three communication schemes

- **Synchronous parameter server**: the server waits for the gradients of all the workers and averages them.
- **Asynchronous parameter server**: the server updates the weights at every gradient received, without waiting for the slowest workers.
- **All-reduce** with `torch.distributed`: no central server, the processes exchange gradients directly.

## Two versions of the same system

- **Local**: server and workers are Python processes on the same machine, connected by Pipes; it is the version used for the measurements.
- **Distributed**: each node is a Docker container with TCP sockets, started with `docker compose`, with handling of worker failures (elasticity) and server failures (checkpoint).

## What is measured

- Time per epoch, throughput, speedup and efficiency with 1, 2 and 4 workers.
- Share of time spent on computation compared with communication and waiting.
- Staleness of the gradients in asynchronous mode.
- Precision, recall and F1 at the entity level, with the official CoNLL metrics.

## Modules

- [`allreduce`](/TrainingDistribuito/en/allreduce.html)

  All-reduce (Collective Communication pattern): no central server.

- [`app`](/TrainingDistribuito/en/app.html)

  Graphical interface for the presentation. Start it with: `streamlit run app.py`

- [`checkpoint`](/TrainingDistribuito/en/checkpoint.html)

  Parameter server checkpoint: saves the state to disk so that it can resume after a failure.

- [`config`](/TrainingDistribuito/en/config.html)

  Hyperparameters and constants of the project, defined in a single place.

- [`dati`](/TrainingDistribuito/en/dati.html)

  CoNLL-2003 dataset: download, vocabulary, encoding of sentences into numbers, sharding.

- [`main`](/TrainingDistribuito/en/main.html)

  Distributed training experiments for NER on CoNLL-2003: measurements, tables and charts.

- [`metriche`](/TrainingDistribuito/en/metriche.html)

  Official CoNLL metrics: precision, recall and F1 at the ENTITY level.

- [`misure`](/TrainingDistribuito/en/misure.html)

  Measurement of time and quality, shared by all the training strategies.

- [`modello`](/TrainingDistribuito/en/modello.html)

  BiLSTM model for NER, plus the shared functions used by workers, server and all-reduce.

- [`nodo_server`](/TrainingDistribuito/en/nodo_server.html)

  Starts the parameter server in Docker: the workers connect over TCP from other containers.

- [`nodo_worker`](/TrainingDistribuito/en/nodo_worker.html)

  Starts a worker in Docker: it connects to the server over TCP and takes its own shard.

- [`parameter_server`](/TrainingDistribuito/en/parameter_server.html)

  Parameter server: holds the "official" model and updates it with the workers' gradients.

- [`ps_locale`](/TrainingDistribuito/en/ps_locale.html)

  Starts the parameter server with the workers in local processes, connected through Pipes.

- [`worker`](/TrainingDistribuito/en/worker.html)

  Parameter server worker: computes gradients on its own shard of data.
