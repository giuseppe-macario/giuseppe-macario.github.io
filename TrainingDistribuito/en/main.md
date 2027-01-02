---
title: "main"
---

Distributed training experiments for NER on CoNLL-2003: measurements, tables and charts.

Examples:

```text
python main.py                                           # complete comparison (~30-45 min with 4 cores)
python main.py --worker 1 2 --ripetizioni 1 --epoche 1   # quick test
python main.py --esperimento lento --epoche 2            # synchronous vs asynchronous with one slow worker
python main.py --esperimento guasti --epoche 2           # a worker dies during training
python main.py --esperimento modello --epoche 10         # saves the model for the graphical interface
```

All the results (CSV, charts, model) are saved in the `risultati/` folder.

## <a id="STRATEGIE" href="#STRATEGIE">`STRATEGIE`</a>

[View Source](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/main.py#L28-L28)

```python
STRATEGIE = ["ps_sincrona", "ps_asincrona", "allreduce"]
```

The three strategies compared: synchronous parameter server, asynchronous parameter server, and all-reduce.

## <a id="COLONNE" href="#COLONNE">`COLONNE`</a>

[View Source](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/main.py#L31-L32)

```python
COLONNE = ["strategia", "worker", "tempo_epoca", "frasi_al_secondo", "speedup", "efficienza",
           "quota_calcolo", "staleness", "tempo_a_soglia", "f1_test", "precisione", "richiamo"]
```

Columns of the summary table (`risultati/riepilogo.csv`).

## <a id="esegui" href="#esegui">`esegui`</a>

[View Source](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/main.py#L38-L55)

```python
def esegui(strategia, esempi, n_parole, n, a, seme=0, **opzioni):
```

Runs a training with the given strategy.

**Arguments:**

- `strategia`: one of the names in [`STRATEGIE`](#STRATEGIE).
- `esempi, n_parole`: data and vocabulary size.
- `n`: number of workers.
- `a`: command-line arguments (epoche, batch, lr).
- `seme`: random seed of the repetition.
- `**opzioni`: additional options of the parameter server (lenti, guasti, elastico).

**Returns:** The dictionary of results (see [`misure.risultato()`](/TrainingDistribuito/en/misure.html#risultato)).

## <a id="confronto" href="#confronto">`confronto`</a>

[View Source](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/main.py#L58-L73)

```python
def confronto(esempi, n_parole, a):
```

Main experiment: every strategy with every number of workers, repeated with different seeds.

It prints the progress, then the summary table, and saves CSV files and charts.

## <a id="riga" href="#riga">`riga`</a>

[View Source](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/main.py#L76-L91)

```python
def riga(strategia, n, seme, r, epoche):
```

Turns the results of a single training into a table row.

**Returns:** Dictionary with the measurements of the training (one row of `risultati/esecuzioni.csv`).

## <a id="media_dev" href="#media_dev">`media_dev`</a>

[View Source](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/main.py#L96-L99)

```python
def media_dev(gruppo, chiave):
```

Returns the mean and standard deviation of the value `chiave` in the rows of the group.

## <a id="statistiche" href="#statistiche">`statistiche`</a>

[View Source](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/main.py#L102-L136)

```python
def statistiche(esecuzioni, lista_worker):
```

Summarizes the repetitions: mean ± standard deviation for (strategy, number of workers).

It also computes speedup, efficiency and time to threshold, relative to a common reference: all-reduce with 1 worker, that is, a single process that in practice does not communicate.

**Returns:** Triple (table, time per epoch of the reference, F1 threshold used for the time to threshold).

## <a id="stampa_e_salva" href="#stampa_e_salva">`stampa_e_salva`</a>

[View Source](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/main.py#L139-L148)

```python
def stampa_e_salva(esecuzioni, tabella, t_base, soglia):
```

Prints the summary table and saves the two CSV files (detail and summary).

## <a id="grafici_confronto" href="#grafici_confronto">`grafici_confronto`</a>

[View Source](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/main.py#L153-L170)

```python
def grafici_confronto(esecuzioni, tabella, lista_worker):
```

Draws the comparison charts: speedup and quality over time.

## <a id="curve" href="#curve">`curve`</a>

[View Source](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/main.py#L173-L188)

```python
def curve(titolo, file, prove, esempi, n_parole, a):
```

Runs some variants and draws their F1-time curves ("lento" (slow) and "guasti" (failures) experiments).

**Arguments:**

- `titolo, file`: title of the chart and name of the PNG file.
- `prove`: list of triples (name to show, strategy, parameter server options).
- `esempi, n_parole, a`: data and command-line arguments.

## <a id="disegna" href="#disegna">`disegna`</a>

[View Source](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/main.py#L191-L193)

```python
def disegna(storia, etichetta, stile='.-'):
```

Draws the curve of the validation F1 as a function of training time.

## <a id="salva_grafico" href="#salva_grafico">`salva_grafico`</a>

[View Source](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/main.py#L196-L200)

```python
def salva_grafico(titolo, file):
```

Completes the current chart (title, grid, legend) and saves it in `risultati/`.

## <a id="salva_modello" href="#salva_modello">`salva_modello`</a>

[View Source](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/main.py#L203-L208)

```python
def salva_modello(r, epoche):
```

Saves the weights and metrics of the trained model, used by the graphical interface ([`app.py`](/TrainingDistribuito/en/app.html)).

## <a id="salva_csv" href="#salva_csv">`salva_csv`</a>

[View Source](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/main.py#L211-L217)

```python
def salva_csv(file, righe):
```

Saves a list of dictionaries as a CSV file (the keys become the columns).
