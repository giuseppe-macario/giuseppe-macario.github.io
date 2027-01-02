---
title: "worker"
---

Worker del parameter server: calcola gradienti sul proprio shard di dati.

Il worker comunica con il server tramite una connessione che offre `send()` e `recv()`: una Pipe nella versione locale, un socket TCP nella versione Docker. Il codice è lo stesso.

Ciclo di lavoro:

1. PULL: riceve dal server i pesi aggiornati;
2. calcola il gradiente su un mini-batch del proprio shard;
3. PUSH: invia il gradiente al server.

Gli scambi sono **sparsi**: della tabella delle parole, che contiene circa il 90% dei parametri, viaggiano solo le righe delle parole presenti nel mini-batch. Per questo il worker sceglie il mini-batch in anticipo e comunica al server quali righe gli serviranno.

## <a id="worker" href="#worker">`worker`</a>

[Codice sorgente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/worker.py#L24-L66)

```python
def worker(
    conn,
    wid,
    n_worker,
    shard,
    n_parole,
    batch,
    seme=0,
    ritardo=0.0,
    guasto_al_passo=None
):
```

Esegue il ciclo di lavoro del worker finché il server non comunica la fine (None).

**Argomenti:**

- `conn`: connessione verso il server (Pipe o socket TCP).
- `wid`: numero identificativo del worker (0, 1, 2...).
- `n_worker`: numero totale di worker; ognuno elabora batch/n_worker frasi per passo.
- `shard`: la parte di frasi di training assegnata a questo worker.
- `n_parole`: dimensione del vocabolario (serve per creare il modello).
- `batch`: batch globale.
- `seme`: seme casuale; ogni worker usa seme + wid, per avere ordini dei dati diversi.
- `ritardo`: secondi di attesa aggiunti a ogni passo, per simulare una macchina lenta.
- `guasto_al_passo`: se indicato, il worker muore di colpo a quel passo (guasto simulato).

Il primo messaggio inviato al server contiene solo le righe che servono per il primo mini-batch. Ogni messaggio successivo è la tupla (wid, versione dei pesi usati, righe del gradiente, gradiente, frasi elaborate, secondi di calcolo, righe per il prossimo mini-batch).
