---
title: "nodo_worker"
---

Avvio di un worker in Docker: si collega al server via TCP e prende il proprio shard.

L'algoritmo è lo stesso della versione locale ([`worker.py`](/TrainingDistribuito/it/worker.html)). Se il server cade, il worker aspetta che riparta e si ricollega (il server riprende dal checkpoint). Si lancia con `python nodo_worker.py` (lo fa docker compose).

Variabili d'ambiente (vedi `docker-compose.yml`):

- SERVER: nome di rete del server (in docker compose, il nome del servizio: "server");
- BATCH: batch globale;
- RITARDO: secondi di attesa aggiuntivi a ogni passo;
- LENTO: id del worker da rendere 10 volte più lento (straggler).

## <a id="collegati" href="#collegati">`collegati`</a>

[Codice sorgente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/nodo_worker.py#L22-L31)

```python
def collegati(server):
```

Riprova ogni secondo finché il server non risponde (all'avvio o dopo un suo guasto).

**Restituisce:** La connessione aperta verso il server.
