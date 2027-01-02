---
title: "nodo_server"
---

Avvio del parameter server in Docker: i worker si collegano via TCP da altri container.

L'algoritmo è lo stesso della versione locale ([`parameter_server.py`](/TrainingDistribuito/it/parameter_server.html)): cambia solo il modo in cui si creano le connessioni. Si lancia con `python nodo_server.py` (lo fa docker compose).

Configurazione tramite variabili d'ambiente (vedi `docker-compose.yml`):

- WORKER: numero di worker da attendere;
- MODALITA: "sincrona" o "asincrona";
- ELASTICO: "1" per proseguire se un worker muore, "0" per fermarsi;
- EPOCHE, LR: durata dell'addestramento e passo di apprendimento;
- CHECKPOINT: file del checkpoint (vuoto = disattivato);
- VALUTAZIONI: valutazioni per epoca (più punti nel grafico dal vivo).

## <a id="accetta_worker" href="#accetta_worker">`accetta_worker`</a>

[Codice sorgente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/nodo_server.py#L23-L35)

```python
def accetta_worker(n):
```

Attende che n worker si colleghino e assegna a ciascuno un numero (registrazione).

**Restituisce:** Dizionario {id worker: connessione}.
