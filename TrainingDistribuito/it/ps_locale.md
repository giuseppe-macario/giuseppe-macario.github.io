---
title: "ps_locale"
---

Avvio del parameter server con i worker in processi locali, collegati tramite Pipe.

È la versione usata per gli esperimenti di misura. L'algoritmo vero e proprio sta in [`parameter_server.py`](/TrainingDistribuito/it/parameter_server.html) e [`worker.py`](/TrainingDistribuito/it/worker.html): questo modulo si limita a creare i processi e le connessioni tra loro.

## <a id="addestra_ps" href="#addestra_ps">`addestra_ps`</a>

[Codice sorgente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/ps_locale.py#L15-L51)

```python
def addestra_ps(
    esempi,
    n_parole,
    n_worker,
    modalita='sincrona',
    epoche=EPOCHE,
    batch=BATCH,
    lr=LR,
    seme=0,
    lenti=None,
    guasti=None,
    elastico=True
):
```

Addestra il modello con un parameter server e n_worker processi locali.

**Argomenti:**

- `esempi`: dizionario degli esempi (train, validation, test).
- `n_parole`: dimensione del vocabolario.
- `n_worker`: numero di worker.
- `modalita`: "sincrona" o "asincrona".
- `epoche`: passaggi completi sul training.
- `batch`: batch globale.
- `lr`: passo di apprendimento.
- `seme`: seme casuale (pesi iniziali, shard, ordine dei dati, dropout).
- `lenti`: dizionario {id worker: secondi di ritardo per passo}, per simulare macchine lente.
- `guasti`: dizionario {id worker: passo in cui il worker muore}, per simulare guasti.
- `elastico`: se True il server prosegue senza i worker morti, altrimenti si ferma.

**Restituisce:** Il dizionario dei risultati (vedi [`misure.risultato()`](/TrainingDistribuito/it/misure.html#risultato)).
