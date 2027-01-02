---
title: "TrainingDistribuito"
subtitle: "Reti neurali in PyTorch"
description: "Training distribuito di una BiLSTM per la Named Entity Recognition con PyTorch: parameter server, all-reduce e versione Docker. Documentazione del codice."
---

Training distribuito di una rete neurale per la **Named Entity Recognition** (NER):
una BiLSTM addestrata da zero con PyTorch sul dataset CoNLL-2003, con l'addestramento
suddiviso tra più worker.

## Tre schemi di comunicazione

- **Parameter server sincrono**: il server attende i gradienti di tutti i worker e li media.
- **Parameter server asincrono**: il server aggiorna i pesi a ogni gradiente ricevuto, senza attendere i worker più lenti.
- **All-reduce** con `torch.distributed`: nessun server centrale, i processi si scambiano direttamente i gradienti.

## Due versioni dello stesso sistema

- **Locale**: server e worker sono processi Python sulla stessa macchina, collegati da Pipe; è la versione usata per le misure.
- **Distribuita**: ogni nodo è un container Docker con socket TCP, avviato con `docker compose`, con gestione dei guasti dei worker (elasticità) e del server (checkpoint).

## Che cosa si misura

- Tempo per epoca, throughput, speedup ed efficienza con 1, 2 e 4 worker.
- Quota del tempo spesa nel calcolo rispetto a comunicazione e attesa.
- Staleness dei gradienti nella modalità asincrona.
- Precisione, richiamo e F1 a livello di entità, con le metriche ufficiali di CoNLL.

## Moduli

- [`allreduce`](/TrainingDistribuito/it/allreduce.html)

  All-reduce (Collective Communication pattern): nessun server centrale.

- [`app`](/TrainingDistribuito/it/app.html)

  Interfaccia grafica per la presentazione. Avvio: `streamlit run app.py`

- [`checkpoint`](/TrainingDistribuito/it/checkpoint.html)

  Checkpoint del parameter server: salva lo stato su disco per poter riprendere dopo un guasto.

- [`config`](/TrainingDistribuito/it/config.html)

  Iperparametri e costanti del progetto, definiti in un solo punto.

- [`dati`](/TrainingDistribuito/it/dati.html)

  Dataset CoNLL-2003: download, vocabolario, codifica delle frasi in numeri, sharding.

- [`main`](/TrainingDistribuito/it/main.html)

  Esperimenti di training distribuito per la NER su CoNLL-2003: misure, tabelle e grafici.

- [`metriche`](/TrainingDistribuito/it/metriche.html)

  Metriche ufficiali di CoNLL: precisione, richiamo e F1 a livello di ENTITÀ.

- [`misure`](/TrainingDistribuito/it/misure.html)

  Misura del tempo e della qualità, comune a tutte le strategie di addestramento.

- [`modello`](/TrainingDistribuito/it/modello.html)

  Modello BiLSTM per la NER, più le funzioni comuni usate da worker, server e all-reduce.

- [`nodo_server`](/TrainingDistribuito/it/nodo_server.html)

  Avvio del parameter server in Docker: i worker si collegano via TCP da altri container.

- [`nodo_worker`](/TrainingDistribuito/it/nodo_worker.html)

  Avvio di un worker in Docker: si collega al server via TCP e prende il proprio shard.

- [`parameter_server`](/TrainingDistribuito/it/parameter_server.html)

  Parameter server: custodisce il modello "ufficiale" e lo aggiorna con i gradienti dei worker.

- [`ps_locale`](/TrainingDistribuito/it/ps_locale.html)

  Avvio del parameter server con i worker in processi locali, collegati tramite Pipe.

- [`worker`](/TrainingDistribuito/it/worker.html)

  Worker del parameter server: calcola gradienti sul proprio shard di dati.
