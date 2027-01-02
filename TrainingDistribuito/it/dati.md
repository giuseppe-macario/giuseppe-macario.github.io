---
title: "dati"
---

Dataset CoNLL-2003: download, vocabolario, codifica delle frasi in numeri, sharding.

Ogni frase è una lista di parole, ognuna con la sua etichetta (formato IOB2):

```text
Apple  CEO  John   Ternus  met  Italian  suppliers  in  Rome   .
B-ORG  O    B-PER  I-PER   O    B-MISC   O          O   B-LOC  O
```

`B-` = inizio di un'entità, `I-` = continuazione, `O` = nessuna entità.

Una rete neurale lavora con numeri, non con parole: questo modulo trasforma ogni frase in tre sequenze di numeri (indici delle parole, forme delle parole, indici delle etichette).

## <a id="URL" href="#URL">`URL`</a>

[Codice sorgente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/dati.py#L20-L21)

```python
URL = ("https://huggingface.co/datasets/extraordinarylab/conll2003/resolve/"
       "04f70077bb8eafd674d1149d4d37a36cf08c96a2/data/{}-00000-of-00001.parquet")
```

Copia del dataset su Hugging Face, fissata a una versione precisa (commit): così il progetto usa sempre esattamente gli stessi dati. `{}` = train, validation o test.

## <a id="CARTELLA" href="#CARTELLA">`CARTELLA`</a>

[Codice sorgente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/dati.py#L25-L25)

```python
CARTELLA = "dati_conll"
```

Cartella locale in cui vengono salvati i file scaricati.

## <a id="PARTI" href="#PARTI">`PARTI`</a>

[Codice sorgente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/dati.py#L28-L28)

```python
PARTI = ("train", "validation", "test")
```

Le tre parti della suddivisione ufficiale di CoNLL-2003.

## <a id="ETICHETTE" href="#ETICHETTE">`ETICHETTE`</a>

[Codice sorgente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/dati.py#L31-L31)

```python
ETICHETTE = ["O", "B-PER", "I-PER", "B-ORG", "I-ORG", "B-LOC", "I-LOC", "B-MISC", "I-MISC"]
```

Le 9 etichette possibili. La posizione nella lista è il numero usato dal modello.

## <a id="PAD" href="#PAD">`PAD`</a>

[Codice sorgente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/dati.py#L34-L34)

```python
PAD = 0
```

Indice di riempimento: allunga le frasi corte fino alla lunghezza della più lunga del batch.

## <a id="SCONOSCIUTA" href="#SCONOSCIUTA">`SCONOSCIUTA`</a>

[Codice sorgente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/dati.py#L37-L37)

```python
SCONOSCIUTA = 1
```

Indice delle parole che non sono nel vocabolario.

## <a id="IGNORA" href="#IGNORA">`IGNORA`</a>

[Codice sorgente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/dati.py#L40-L40)

```python
IGNORA = -100
```

Etichetta delle posizioni di riempimento: PyTorch le esclude dal calcolo della loss.

## <a id="N_FORME" href="#N_FORME">`N_FORME`</a>

[Codice sorgente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/dati.py#L43-L43)

```python
N_FORME = 6
```

Numero di forme possibili: le 5 restituite da [`forma()`](#forma) più il riempimento (0).

## <a id="scarica" href="#scarica">`scarica`</a>

[Codice sorgente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/dati.py#L47-L54)

```python
def scarica():
```

Scarica i tre file del dataset (circa 1 MB in tutto), solo se non sono già presenti.

## <a id="leggi" href="#leggi">`leggi`</a>

[Codice sorgente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/dati.py#L57-L67)

```python
def leggi(parte):
```

Legge una parte del dataset dal file parquet.

**Argomenti:**

- `parte`: "train", "validation" o "test".

**Restituisce:** Lista di frasi; ogni frase è una coppia (lista di parole, lista di etichette).

## <a id="forma" href="#forma">`forma`</a>

[Codice sorgente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/dati.py#L70-L84)

```python
def forma(parola):
```

Classifica la "forma" di una parola: maiuscole e cifre sono indizi importanti per riconoscere i nomi propri, anche quando la parola non è nel vocabolario.

**Restituisce:** Un numero da 1 a 5 (lo 0 è riservato al riempimento).

## <a id="crea_vocabolario" href="#crea_vocabolario">`crea_vocabolario`</a>

[Codice sorgente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/dati.py#L87-L106)

```python
def crea_vocabolario(frasi, frequenza_minima=2):
```

Assegna un numero intero a ogni parola del training.

Le parole sono convertite in minuscolo (la maiuscola è già descritta dalla forma). Le parole troppo rare vengono escluse: il modello le tratterà come "sconosciute", e impara così a gestire anche le parole mai viste.

**Argomenti:**

- `frasi`: frasi di training, come restituite da [`leggi()`](#leggi).
- `frequenza_minima`: quante volte una parola deve comparire per entrare nel vocabolario.

**Restituisce:** Dizionario {parola: indice}, con gli indici speciali PAD e SCONOSCIUTA.

## <a id="codifica" href="#codifica">`codifica`</a>

[Codice sorgente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/dati.py#L109-L127)

```python
def codifica(frasi, vocabolario):
```

Trasforma le frasi in numeri.

**Argomenti:**

- `frasi`: lista di coppie (parole, etichette).
- `vocabolario`: dizionario creato da [`crea_vocabolario()`](#crea_vocabolario).

**Restituisce:** Lista di "esempi"; ogni esempio è una terna di array NumPy della stessa lunghezza della frase: (indici delle parole, forme, indici delle etichette).

## <a id="carica" href="#carica">`carica`</a>

[Codice sorgente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/dati.py#L130-L143)

```python
def carica():
```

Scarica (se serve) e prepara tutto il dataset.

Il vocabolario si costruisce solo sul training: validazione e test devono simulare testi nuovi, quindi le loro parole non possono influenzare il modello.

**Restituisce:** Coppia (esempi, n_parole): `esempi` è un dizionario {"train"/"validation"/"test": lista di esempi}; `n_parole` è la dimensione del vocabolario.

## <a id="mini_batch" href="#mini_batch">`mini_batch`</a>

[Codice sorgente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/dati.py#L146-L166)

```python
def mini_batch(esempi, dimensione, seme):
```

Generatore infinito di mini-batch, cioè di piccoli gruppi di frasi.

Le frasi vengono rimescolate a ogni passaggio completo; i batch hanno sempre la stessa dimensione (a cavallo tra due passaggi si prendono frasi da entrambi).

**Argomenti:**

- `esempi`: frasi codificate da cui pescare (di solito lo shard di un worker).
- `dimensione`: numero di frasi per mini-batch.
- `seme`: seme del generatore casuale (stesso seme = stessa sequenza di batch).

**Restituisce:** Un generatore: ogni `next()` produce una lista di `dimensione` esempi.

## <a id="crea_shard" href="#crea_shard">`crea_shard`</a>

[Codice sorgente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/dati.py#L169-L184)

```python
def crea_shard(esempi, n, seme=0):
```

Divide le frasi in n parti di dimensione (quasi) uguale, una per worker (Sharding pattern).

Le frasi vengono prima mescolate, così ogni shard è un campione rappresentativo. Con lo stesso seme, ogni processo ottiene esattamente la stessa suddivisione.

**Argomenti:**

- `esempi`: frasi codificate da dividere.
- `n`: numero di shard (= numero di worker).
- `seme`: seme del mescolamento.

**Restituisce:** Lista di n liste di esempi.
