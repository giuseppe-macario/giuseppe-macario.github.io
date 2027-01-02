---
title: "allreduce"
---

All-reduce (Collective Communication pattern): nessun server centrale.

Ogni processo ha una copia completa del modello e il proprio shard di dati. A ogni passo:

1. calcola il gradiente sul proprio mini-batch;
2. ALL-REDUCE: tutti i processi si scambiano i gradienti e ottengono la loro media;
3. ognuno aggiorna la propria copia: essendo partiti uguali, restano tutti identici.

L'all-reduce è **sparso**: circa il 90% dei parametri sta nella tabella dei vettori delle parole, ma a ogni passo hanno gradiente diverso da zero solo le righe delle parole presenti nei mini-batch. Si scambiano solo quelle, e il risultato è lo stesso che si avrebbe inviando tutto.

La comunicazione usa `torch.distributed` con il backend "gloo", adatto alla CPU.

## <a id="media_gradienti" href="#media_gradienti">`media_gradienti`</a>

[Codice sorgente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/allreduce.py#L28-L63)

```python
def media_gradienti(gradienti, n):
```

Calcola la media dei gradienti tra tutti i processi, scambiando solo le righe usate.

`dist.all_reduce` combina i tensori di tutti i processi (somma o massimo) e lascia a ognuno il risultato. I tensori devono avere la stessa forma ovunque, ma ogni processo ha usato parole diverse: prima ci si accorda quindi sulle righe da scambiare. Tutti i processi devono chiamare questa funzione nello stesso momento, altrimenti restano in attesa.

**Argomenti:**

- `gradienti`: lista di array NumPy prodotta da [`modello.gradiente()`](/TrainingDistribuito/it/modello.html#gradiente). Il primo è il gradiente della tabella delle parole (una riga per parola).
- `n`: numero di processi.

**Restituisce:** Lista di array NumPy con le medie, nello stesso ordine e con le stesse forme.

## <a id="processo" href="#processo">`processo`</a>

[Codice sorgente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/allreduce.py#L66-L102)

```python
def processo(
    rank,
    n,
    esempi,
    n_parole,
    epoche,
    batch,
    lr,
    seme,
    porta,
    coda_risultati
):
```

Codice eseguito da ciascuno degli n processi.

**Argomenti:**

- `rank`: numero del processo (0, 1, ..., n-1). Il processo 0 misura e valuta.
- `n`: numero totale di processi.
- `esempi, n_parole, epoche, batch, lr, seme`: come in [`addestra_allreduce()`](#addestra_allreduce).
- `porta`: porta TCP su cui i processi si incontrano per formare il gruppo.
- `coda_risultati`: coda in cui il processo 0 mette i risultati finali.

## <a id="porta_libera" href="#porta_libera">`porta_libera`</a>

[Codice sorgente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/allreduce.py#L105-L109)

```python
def porta_libera():
```

Chiede al sistema operativo una porta TCP libera (per non scontrarsi con altre esecuzioni).

## <a id="addestra_allreduce" href="#addestra_allreduce">`addestra_allreduce`</a>

[Codice sorgente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/allreduce.py#L112-L137)

```python
def addestra_allreduce(
    esempi,
    n_parole,
    n_worker,
    epoche=EPOCHE,
    batch=BATCH,
    lr=LR,
    seme=0
):
```

Addestra il modello con n_worker processi che si scambiano i gradienti con l'all-reduce.

**Argomenti:**

- `esempi`: dizionario degli esempi (train, validation, test).
- `n_parole`: dimensione del vocabolario.
- `n_worker`: numero di processi.
- `epoche`: passaggi completi sul training.
- `batch`: batch globale (ogni processo ne elabora batch/n_worker).
- `lr`: passo di apprendimento.
- `seme`: seme casuale.

**Restituisce:** Il dizionario dei risultati (vedi [`misure.risultato()`](/TrainingDistribuito/it/misure.html#risultato)), prodotto dal processo 0.
