---
title: "checkpoint"
---

Checkpoint del parameter server: salva lo stato su disco per poter riprendere dopo un guasto.

Il parameter server è un "single point of failure": se muore, l'addestramento è perso. Salvando periodicamente il suo stato, un server riavviato può riprendere da dove era rimasto.

Lo stato comprende:

- i pesi del modello;
- lo stato dell'ottimizzatore Adam, che ricorda i gradienti passati;
- i contatori (frasi elaborate e versione dei pesi);
- il numero di worker attivi: alla ripresa il server aspetta solo quelli.

I worker non hanno stato da salvare: i pesi li ricevono dal server.

## <a id="salva" href="#salva">`salva`</a>

[Codice sorgente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/checkpoint.py#L19-L36)

```python
def salva(file, modello, ottimizzatore, elaborate, versione, worker):
```

Salva lo stato del server in modo atomico.

Prima si scrive un file temporaneo, poi lo si rinomina: la rinomina è un'operazione istantanea, quindi se il server muore a metà scrittura il checkpoint precedente resta integro.

**Argomenti:**

- `file`: percorso del checkpoint.
- `modello, ottimizzatore`: modello e ottimizzatore del server.
- `elaborate`: frasi elaborate finora.
- `versione`: numero di aggiornamenti dei pesi fatti finora.
- `worker`: numero di worker attivi in questo momento.

## <a id="carica" href="#carica">`carica`</a>

[Codice sorgente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/checkpoint.py#L39-L54)

```python
def carica(file, modello, ottimizzatore):
```

Ripristina lo stato salvato, se il checkpoint esiste.

**Argomenti:**

- `file`: percorso del checkpoint.
- `modello, ottimizzatore`: oggetti in cui caricare lo stato salvato.

**Restituisce:** Coppia (elaborate, versione); (0, 0) se il checkpoint non esiste.

## <a id="worker_attivi" href="#worker_attivi">`worker_attivi`</a>

[Codice sorgente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/checkpoint.py#L57-L60)

```python
def worker_attivi(file):
```

Restituisce il numero di worker attivi al momento dell'ultimo salvataggio, oppure None se il checkpoint non c'è (o se `file` è None).
