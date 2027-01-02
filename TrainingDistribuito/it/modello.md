---
title: "modello"
---

Modello BiLSTM per la NER, più le funzioni comuni usate da worker, server e all-reduce.

Per ogni parola il modello riceve la parola stessa e la sua "forma" (maiuscole, cifre...). La LSTM bidirezionale legge la frase da sinistra a destra E da destra a sinistra, così per decidere l'etichetta di una parola usa sia il contesto che precede sia quello che segue.

Le funzioni di questo modulo scambiano pesi e gradienti come liste di array NumPy, un formato semplice da inviare tra processi (Pipe) o tra macchine (socket TCP).

## <a id="BiLSTM" href="#BiLSTM">`BiLSTM`</a>

[Codice sorgente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/modello.py#L18-L56)

```python
class BiLSTM(nn.Module):
```

Rete per la NER: vettori di parole e forme → LSTM bidirezionale → punteggi delle etichette.

**Argomenti:**

- `n_parole`: dimensione del vocabolario.
- `dim_parola`: lunghezza del vettore che rappresenta ogni parola.
- `dim_forma`: lunghezza del vettore che rappresenta ogni forma.
- `dim_nascosta`: dimensione dello stato interno della LSTM, per ciascuna direzione.

### <a id="BiLSTM.__init__" href="#BiLSTM.__init__">`BiLSTM.__init__`</a>

[Codice sorgente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/modello.py#L29-L38)

```python
BiLSTM(n_parole, dim_parola=64, dim_forma=8, dim_nascosta=64)
```

### <a id="BiLSTM.forward" href="#BiLSTM.forward">`BiLSTM.forward`</a>

[Codice sorgente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/modello.py#L40-L56)

```python
def forward(parole, forme, lunghezze):
```

Calcola i punteggi delle etichette per ogni parola di ogni frase del batch.

**Argomenti:**

- `parole, forme`: tensori (n_frasi, lunghezza_massima) di indici.
- `lunghezze`: lunghezza reale di ogni frase (senza riempimento).

**Restituisce:** Tensore (n_frasi, lunghezza_massima, 9): un punteggio per ogni etichetta.

## <a id="crea_modello" href="#crea_modello">`crea_modello`</a>

[Codice sorgente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/modello.py#L59-L66)

```python
def crea_modello(n_parole, seme=0):
```

Crea un nuovo modello con pesi iniziali casuali.

Con lo stesso seme, processi diversi creano modelli identici: è così che, nell'all-reduce, tutte le copie del modello partono uguali.

## <a id="prepara_batch" href="#prepara_batch">`prepara_batch`</a>

[Codice sorgente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/modello.py#L69-L87)

```python
def prepara_batch(esempi):
```

Allinea frasi di lunghezza diversa in tensori rettangolari, riempiendo con zeri.

**Argomenti:**

- `esempi`: lista di terne (parole, forme, etichette) prodotte da [`dati.codifica()`](/TrainingDistribuito/it/dati.html#codifica).

**Restituisce:** Quaterna di tensori (parole, forme, lunghezze, etichette). Nelle posizioni di riempimento le etichette valgono IGNORA, così non contano nella loss.

## <a id="gradiente" href="#gradiente">`gradiente`</a>

[Codice sorgente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/modello.py#L90-L112)

```python
def gradiente(modello, esempi):
```

Calcola il gradiente della loss su un mini-batch: è il lavoro di ogni worker.

Il gradiente indica in che direzione modificare ogni peso per ridurre l'errore. La loss è la cross-entropy: penalizza le probabilità basse assegnate all'etichetta giusta.

**Argomenti:**

- `modello`: copia locale del modello, con i pesi ricevuti dal server.
- `esempi`: mini-batch di frasi codificate.

**Restituisce:** Lista di array NumPy, uno per ogni gruppo di pesi del modello (copie indipendenti).

## <a id="righe_usate" href="#righe_usate">`righe_usate`</a>

[Codice sorgente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/modello.py#L115-L121)

```python
def righe_usate(esempi):
```

Restituisce le righe della tabella delle parole che servono per un mini-batch.

Sono gli indici delle parole presenti nelle frasi, ordinati e senza ripetizioni: le altre righe non influenzano il calcolo e hanno gradiente zero, quindi è inutile trasmetterle.

## <a id="leggi_pesi" href="#leggi_pesi">`leggi_pesi`</a>

[Codice sorgente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/modello.py#L124-L132)

```python
def leggi_pesi(modello, righe=None):
```

Restituisce una copia dei pesi del modello come lista di array NumPy (per inviarli).

Se `righe` è indicato, della tabella delle parole (il primo gruppo di pesi) si copiano solo quelle righe.

## <a id="scrivi_pesi" href="#scrivi_pesi">`scrivi_pesi`</a>

[Codice sorgente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/modello.py#L135-L146)

```python
def scrivi_pesi(modello, pesi, righe=None):
```

Sostituisce i pesi del modello con quelli ricevuti (lista di array NumPy).

Se `righe` è indicato, il primo gruppo di pesi contiene solo quelle righe della tabella delle parole: le altre restano com'erano.

## <a id="applica_gradiente" href="#applica_gradiente">`applica_gradiente`</a>

[Codice sorgente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/modello.py#L149-L163)

```python
def applica_gradiente(modello, ottimizzatore, gradienti):
```

Esegue un passo di aggiornamento dei pesi con i gradienti ricevuti.

È il lavoro del parameter server (o di ogni processo, nell'all-reduce). L'ottimizzatore Adam adatta automaticamente la grandezza del passo per ogni peso.

**Argomenti:**

- `modello`: il modello da aggiornare.
- `ottimizzatore`: l'ottimizzatore Adam associato al modello.
- `gradienti`: lista di array NumPy, nello stesso ordine dei parametri del modello.

## <a id="predici" href="#predici">`predici`</a>

[Codice sorgente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/modello.py#L166-L186)

```python
def predici(modello, esempi, dimensione=256):
```

Fa prevedere al modello l'etichetta di ogni parola.

**Argomenti:**

- `modello`: il modello addestrato.
- `esempi`: frasi codificate.
- `dimensione`: frasi elaborate alla volta (solo per contenere la memoria usata).

**Restituisce:** Per ogni frase, la lista delle etichette previste (stringhe come "B-PER").

## <a id="etichette_vere" href="#etichette_vere">`etichette_vere`</a>

[Codice sorgente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/modello.py#L189-L191)

```python
def etichette_vere(esempi):
```

Restituisce, per ogni frase, la lista delle etichette corrette (stringhe come "B-PER").
