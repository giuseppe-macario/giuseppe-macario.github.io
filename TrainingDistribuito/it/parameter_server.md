---
title: "parameter_server"
---

Parameter server: custodisce il modello "ufficiale" e lo aggiorna con i gradienti dei worker.

Il server non sa se i worker sono processi locali o container in rete: comunica solo tramite connessioni con `send()` e `recv()` (Pipe in locale, socket TCP in Docker). Se un worker muore, la sua connessione si chiude e il server se ne accorge.

Due modalità:

- **sincrona**: il server aspetta un gradiente da ogni worker (barriera), ne fa la media e aggiorna i pesi una volta; poi invia a tutti i pesi nuovi;
- **asincrona**: il server aggiorna i pesi appena arriva un gradiente e rimanda i pesi nuovi solo a quel worker, senza aspettare gli altri.

Gli scambi sono **sparsi**: della tabella delle parole ogni worker invia solo le righe del gradiente diverse da zero e riceve solo le righe che gli servono per il prossimo mini-batch. Il risultato è lo stesso che si avrebbe trasmettendo l'intera tabella.

## <a id="ricevi" href="#ricevi">`ricevi`</a>

[Codice sorgente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/parameter_server.py#L29-L50)

```python
def ricevi(connessioni):
```

Attende che almeno un worker abbia scritto e restituisce i messaggi arrivati.

Se la connessione di un worker si è chiusa (worker morto), lo toglie dal dizionario: è così che il server rileva i guasti.

**Argomenti:**

- `connessioni`: dizionario {id worker: connessione}; viene modificato in caso di guasto.

**Restituisce:** Lista dei messaggi ricevuti (può essere vuota se l'unico evento è stato un guasto).

## <a id="invia" href="#invia">`invia`</a>

[Codice sorgente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/parameter_server.py#L53-L58)

```python
def invia(connessioni, wid, messaggio):
```

Invia un messaggio a un worker; se nel frattempo è morto, lo toglie dal dizionario.

## <a id="prime_richieste" href="#prime_richieste">`prime_richieste`</a>

[Codice sorgente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/parameter_server.py#L61-L74)

```python
def prime_richieste(connessioni):
```

Riceve da ogni worker le righe della tabella delle parole per il suo primo mini-batch.

**Restituisce:** Dizionario {id worker: righe}. I worker già morti vengono tolti da `connessioni`.

## <a id="media_gradienti" href="#media_gradienti">`media_gradienti`</a>

[Codice sorgente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/parameter_server.py#L77-L93)

```python
def media_gradienti(ricevuti, n_parole):
```

Calcola la media dei gradienti sparsi, ricostruendo quello della tabella delle parole.

**Argomenti:**

- `ricevuti`: lista di coppie (righe, gradiente): il primo array del gradiente contiene solo quelle righe della tabella delle parole; tutte le altre valgono zero.
- `n_parole`: numero di righe della tabella completa.

**Restituisce:** Lista di array NumPy, nelle forme dei parametri del modello.

## <a id="parameter_server" href="#parameter_server">`parameter_server`</a>

[Codice sorgente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/parameter_server.py#L96-L187)

```python
def parameter_server(
    connessioni,
    esempi,
    n_parole,
    modalita='sincrona',
    epoche=EPOCHE,
    lr=LR,
    seme=0,
    elastico=True,
    stampa=False,
    checkpoint=None,
    valutazioni_per_epoca=VALUTAZIONI_PER_EPOCA
):
```

Esegue l'addestramento dal lato del server.

**Argomenti:**

- `connessioni`: dizionario {id worker: connessione}, già aperte.
- `esempi`: dizionario degli esempi (train, validation, test).
- `n_parole`: dimensione del vocabolario.
- `modalita`: "sincrona" o "asincrona".
- `epoche`: passaggi completi sul training.
- `lr`: passo di apprendimento dell'ottimizzatore Adam.
- `seme`: seme per i pesi iniziali del modello.
- `elastico`: se True, quando un worker muore si prosegue con gli altri; se False, il server si ferma (come un sistema sincrono senza tolleranza ai guasti).
- `stampa`: se True, stampa l'avanzamento a ogni valutazione (usato nella versione Docker).
- `checkpoint`: file in cui salvare lo stato per la ripresa dopo un guasto (None = nessuno).
- `valutazioni_per_epoca`: quante volte per epoca misurare l'F1 sulla validazione.

**Restituisce:** Il dizionario dei risultati (vedi [`misure.risultato()`](/TrainingDistribuito/it/misure.html#risultato)).

Ogni messaggio ricevuto da un worker, dopo la prima richiesta, è la tupla (wid, versione dei pesi usati, righe del gradiente, gradiente, frasi elaborate, secondi di calcolo, righe per il prossimo mini-batch).
