---
title: "app"
---

Graphical interface for the presentation. Start it with: `streamlit run app.py`

Three tabs:

1. **Try the model**: the trained model recognizes the entities in a sentence (immediate);
2. **Results**: tables and charts of the experiments, computed BEFORE the presentation;
3. **Docker cluster**: live distributed training, with failures triggered on command.

Streamlit reruns this script from top to bottom at every interaction (click, text input...): that is why there are no waiting loops, only functions that draw the page.

## <a id="TIPI" href="#TIPI">`TIPI`</a>

[View Source](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/app.py#L24-L25)

```python
TIPI = {"PER": ("Persona", "#f4a6a6"), "LOC": ("Luogo", "#a6d8f4"),
        "ORG": ("Organizzazione", "#b8e6a6"), "MISC": ("Varie", "#f4dca6")}
```

For each type of entity: name in Italian and highlight color.

## <a id="ESEMPI" href="#ESEMPI">`ESEMPI`</a>

[View Source](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/app.py#L28-L32)

```python
ESEMPI = ["Angela Merkel met Volkswagen executives in Berlin on Monday.",
          "The European Central Bank raised interest rates, Christine Lagarde said in Frankfurt.",
          "Juventus beat Inter Milan 2-1 in Turin on Sunday.",
          "Apple will open a new office in Milan next year, Tim Cook told Reuters.",
          "The United Nations held a summit in Geneva about the crisis in Sudan."]
```

Example sentences offered in tab ① (in English, like the training data).

## <a id="NOMI_COLONNE" href="#NOMI_COLONNE">`NOMI_COLONNE`</a>

[View Source](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/app.py#L35-L38)

```python
NOMI_COLONNE = {"strategia": "strategia", "worker": "worker", "tempo_epoca": "tempo/epoca (s)",
                "speedup": "speedup", "efficienza": "efficienza", "quota_calcolo": "% tempo\ndi calcolo",
                "staleness": "staleness\n(n° di aggiornamenti)",
                "f1_test": "F1 test"}
```

Columns shown in tab ② and their readable names (the CSV files also contain the other metrics).

## <a id="carica_modello" href="#carica_modello">`carica_modello`</a>

[View Source](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/app.py#L44-L57)

```python
@st.cache_resource
def carica_modello():
```

Rebuilds the vocabulary from the training set and loads the weights saved by [`main.py`](/TrainingDistribuito/en/main.html).

The vocabulary is not saved to a file: it is rebuilt identically from the training sentences.

**Returns:** Pair (model, vocabulary).

## <a id="evidenzia" href="#evidenzia">`evidenzia`</a>

[View Source](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/app.py#L60-L82)

```python
def evidenzia(parole, etichette):
```

Builds the HTML of the sentence, with the entities colored and their type.

**Arguments:**

- `parole`: words of the sentence.
- `etichette`: labels predicted by the model, one per word.

**Returns:** An HTML string.

## <a id="scheda_modello" href="#scheda_modello">`scheda_modello`</a>

[View Source](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/app.py#L85-L113)

```python
def scheda_modello():
```

Tab ①: the user writes a sentence and sees the recognized entities, plus the model's metrics.

## <a id="immagine" href="#immagine">`immagine`</a>

[View Source](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/app.py#L118-L123)

```python
def immagine(file, didascalia):
```

Shows a chart saved by [`main.py`](/TrainingDistribuito/en/main.html), or a warning if the file does not exist yet.

## <a id="tabella_html" href="#tabella_html">`tabella_html`</a>

[View Source](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/app.py#L126-L137)

```python
def tabella_html(tabella):
```

Converts the results table to HTML.

Streamlit's interactive table (`st.dataframe`) does not wrap its headers: here every newline in the column names becomes a line break.

## <a id="scheda_risultati" href="#scheda_risultati">`scheda_risultati`</a>

[View Source](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/app.py#L140-L160)

```python
def scheda_risultati():
```

Tab ②: summary table and charts of the experiments, read from `risultati/`.

## <a id="docker" href="#docker">`docker`</a>

[View Source](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/app.py#L165-L174)

```python
def docker(*argomenti, env=None):
```

Runs a `docker ...` command and returns its result (output and exit code).

**Arguments:**

- `*argomenti`: parts of the command, for example ("compose", "up", "-d").
- `env`: additional environment variables (e.g. {"WORKER": "4"}), read by docker-compose.yml.

## <a id="elenco_container" href="#elenco_container">`elenco_container`</a>

[View Source](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/app.py#L177-L183)

```python
def elenco_container():
```

Returns the project's containers (name, service, state), with the server first.

## <a id="punti_dal_log" href="#punti_dal_log">`punti_dal_log`</a>

[View Source](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/app.py#L186-L194)

```python
def punti_dal_log(log):
```

Extracts from the server's log the points (epoch, active workers, F1) for the live chart.

It reads the lines printed by `parameter_server()`, which look like: `t= 12.3s epoca=0.50 worker attivi=4 F1 validazione=0.556`

## <a id="stato_addestramento" href="#stato_addestramento">`stato_addestramento`</a>

[View Source](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/app.py#L197-L210)

```python
def stato_addestramento():
```

Reads the state of the cluster.

**Returns:** Quadruple (containers, server log, finito, in_corso):

- `finito`: the server has printed the final line "Fine.";
- `in_corso`: there are live containers and training has not finished. It also holds when the server has been killed but the workers are still waiting for it: it can be restarted with “🔄 Riavvia” (Restart).

## <a id="stato_cluster" href="#stato_cluster">`stato_cluster`</a>

[View Source](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/app.py#L213-L252)

```python
@st.fragment(run_every='2s')
def stato_cluster():
```

Shows the state of the containers (with the buttons to kill or restart them) and the live progress.

## <a id="scheda_cluster" href="#scheda_cluster">`scheda_cluster`</a>

[View Source](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/app.py#L255-L301)

```python
def scheda_cluster():
```

Tab ③: choice of parameters, start and stop of the Docker cluster, live state.

## <a id="pagina" href="#pagina">`pagina`</a>

[View Source](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/app.py#L306-L316)

```python
def pagina():
```

Draws the whole page: title and three tabs.
