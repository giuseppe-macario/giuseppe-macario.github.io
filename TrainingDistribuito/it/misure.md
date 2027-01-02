---
title: "misure"
---

Misura del tempo e della qualità, comune a tutte le strategie di addestramento.

Parameter server e all-reduce usano lo stesso [`Cronometro`](#Cronometro) e lo stesso formato dei risultati ([`risultato()`](#risultato)), così i loro numeri sono direttamente confrontabili.

## <a id="Cronometro" href="#Cronometro">`Cronometro`</a>

[Codice sorgente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/misure.py#L13-L71)

```python
class Cronometro:
```

Misura il tempo di addestramento e, a intervalli regolari, l'F1 sulla validazione.

Durante la valutazione il cronometro è fermo: si misura solo il tempo di addestramento, non quello speso a calcolare l'F1.

**Argomenti:**

- `esempi`: dizionario degli esempi (servono il training per contare le frasi e la validazione per misurare l'F1).
- `valutazioni_per_epoca`: quante volte per epoca misurare l'F1.

**Attributi principali:**

- `tempo`: tempo di addestramento accumulato finora, in secondi.
- `storia`: lista di punti (tempo, epoca, F1 validazione), uno per ogni valutazione.
- `n_frasi`: numero di frasi di training (= frasi di un'epoca).

### <a id="Cronometro.__init__" href="#Cronometro.__init__">`Cronometro.__init__`</a>

[Codice sorgente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/misure.py#L32-L39)

```python
Cronometro(esempi, valutazioni_per_epoca=VALUTAZIONI_PER_EPOCA)
```

### <a id="Cronometro.riprendi_da" href="#Cronometro.riprendi_da">`Cronometro.riprendi_da`</a>

[Codice sorgente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/misure.py#L41-L43)

```python
def riprendi_da(elaborate):
```

Dopo la ripresa da un checkpoint, allinea la prossima valutazione all'intervallo regolare.

### <a id="Cronometro.controlla" href="#Cronometro.controlla">`Cronometro.controlla`</a>

[Codice sorgente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/misure.py#L45-L59)

```python
def controlla(modello, elaborate):
```

Valuta il modello se sono state elaborate abbastanza frasi dall'ultima valutazione.

**Argomenti:**

- `modello`: il modello da valutare.
- `elaborate`: frasi elaborate in totale dall'inizio dell'addestramento.

**Restituisce:** True se ha eseguito una valutazione, False altrimenti.

### <a id="Cronometro.valuta" href="#Cronometro.valuta">`Cronometro.valuta`</a>

[Codice sorgente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/misure.py#L61-L66)

```python
def valuta(modello, elaborate):
```

Ferma il cronometro, misura l'F1 sulla validazione, registra il punto, riparte.

### <a id="Cronometro.concludi" href="#Cronometro.concludi">`Cronometro.concludi`</a>

[Codice sorgente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/misure.py#L68-L71)

```python
def concludi(modello, elaborate):
```

Ultima valutazione a fine addestramento, se non è appena stata fatta.

## <a id="risultato" href="#risultato">`risultato`</a>

[Codice sorgente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/misure.py#L74-L96)

```python
def risultato(cronometro, modello, esempi, elaborate, calcolo, staleness=0.0):
```

Raccoglie i risultati di un addestramento in un dizionario, uguale per tutte le strategie.

**Argomenti:**

- `cronometro`: il [`Cronometro`](#Cronometro) usato durante l'addestramento.
- `modello`: il modello addestrato (viene valutato sul test set).
- `esempi`: dizionario degli esempi.
- `elaborate`: frasi elaborate in totale.
- `calcolo`: tempo medio, per worker, speso a calcolare gradienti.
- `staleness`: ritardo medio dei gradienti (solo modalità asincrona).

**Restituisce:** Dizionario con le chiavi storia, tempo, frasi, calcolo, staleness, test, pesi.
