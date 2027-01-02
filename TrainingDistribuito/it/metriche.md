---
title: "metriche"
---

Metriche ufficiali di CoNLL: precisione, richiamo e F1 a livello di ENTITÀ.

Il calcolo è fatto con seqeval, la libreria di riferimento per la NER, che applica le stesse regole dello script ufficiale di CoNLL. Un'entità conta come corretta solo se sono giusti sia i confini sia il tipo: "Banca Centrale" al posto di "Banca Centrale Europea" è un errore.

- **precisione**: tra le entità trovate dal modello, quante sono giuste;
- **richiamo**: tra le entità vere, quante sono state trovate;
- **F1**: media armonica delle due, cioè un unico numero che le riassume.

## <a id="entita" href="#entita">`entita`</a>

[Codice sorgente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/metriche.py#L18-L30)

```python
def entita(etichette):
```

Estrae le entità da una sequenza di etichette IOB2.

Esempio: ["B-PER", "I-PER", "O", "B-LOC"] → {(0, 2, "PER"), (3, 4, "LOC")}

**Argomenti:**

- `etichette`: lista di etichette di una frase.

**Restituisce:** Insieme di terne (indice di inizio, indice di fine escluso, tipo).

## <a id="valuta" href="#valuta">`valuta`</a>

[Codice sorgente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/metriche.py#L33-L51)

```python
def valuta(vere, predette):
```

Confronta le etichette previste con quelle vere.

**Argomenti:**

- `vere`: liste di etichette corrette, una per frase.
- `predette`: liste di etichette previste dal modello, una per frase.

**Restituisce:** Dizionario con precisione, richiamo, f1 e f1_per_tipo ({"LOC": ..., "MISC": ..., "ORG": ..., "PER": ...}). zero_division=0: se il modello non trova nulla, vale 0.

## <a id="valuta_modello" href="#valuta_modello">`valuta_modello`</a>

[Codice sorgente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/metriche.py#L54-L59)

```python
def valuta_modello(modello, esempi):
```

Fa prevedere al modello le etichette delle frasi e le confronta con quelle vere.

**Restituisce:** Lo stesso dizionario di [`valuta()`](#valuta).
