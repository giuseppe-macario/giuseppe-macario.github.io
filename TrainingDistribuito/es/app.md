---
title: "app"
---

Interfaz gráfica para la presentación. Inicio: `streamlit run app.py`

Tres pestañas:

1. **Prueba el modelo**: el modelo entrenado reconoce las entidades de una frase (inmediato);
2. **Resultados**: tablas y gráficos de los experimentos, calculados ANTES de la presentación;
3. **Clúster Docker**: entrenamiento distribuido en directo, con fallos provocados a petición.

Streamlit vuelve a ejecutar este script de arriba abajo con cada interacción (clic, texto introducido...): por eso no hay bucles de espera, sino solo funciones que dibujan la página.

## <a id="TIPI" href="#TIPI">`TIPI`</a>

[Código fuente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/app.py#L24-L25)

```python
TIPI = {"PER": ("Persona", "#f4a6a6"), "LOC": ("Luogo", "#a6d8f4"),
        "ORG": ("Organizzazione", "#b8e6a6"), "MISC": ("Varie", "#f4dca6")}
```

Para cada tipo de entidad: nombre en italiano y color de resaltado.

## <a id="ESEMPI" href="#ESEMPI">`ESEMPI`</a>

[Código fuente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/app.py#L28-L32)

```python
ESEMPI = ["Angela Merkel met Volkswagen executives in Berlin on Monday.",
          "The European Central Bank raised interest rates, Christine Lagarde said in Frankfurt.",
          "Juventus beat Inter Milan 2-1 in Turin on Sunday.",
          "Apple will open a new office in Milan next year, Tim Cook told Reuters.",
          "The United Nations held a summit in Geneva about the crisis in Sudan."]
```

Frases de ejemplo propuestas en la pestaña ① (en inglés, como los datos de entrenamiento).

## <a id="NOMI_COLONNE" href="#NOMI_COLONNE">`NOMI_COLONNE`</a>

[Código fuente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/app.py#L35-L38)

```python
NOMI_COLONNE = {"strategia": "strategia", "worker": "worker", "tempo_epoca": "tempo/epoca (s)",
                "speedup": "speedup", "efficienza": "efficienza", "quota_calcolo": "% tempo\ndi calcolo",
                "staleness": "staleness\n(n° di aggiornamenti)",
                "f1_test": "F1 test"}
```

Columnas mostradas en la pestaña ② y sus nombres legibles (los CSV contienen también las demás métricas).

## <a id="carica_modello" href="#carica_modello">`carica_modello`</a>

[Código fuente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/app.py#L44-L57)

```python
@st.cache_resource
def carica_modello():
```

Reconstruye el vocabulario a partir del conjunto de entrenamiento y carga los pesos guardados por [`main.py`](/TrainingDistribuito/es/main.html).

El vocabulario no se guarda en un archivo: se reconstruye idéntico a partir de las frases de entrenamiento.

**Devuelve:** Par (modelo, vocabulario).

## <a id="evidenzia" href="#evidenzia">`evidenzia`</a>

[Código fuente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/app.py#L60-L82)

```python
def evidenzia(parole, etichette):
```

Construye el HTML de la frase, con las entidades coloreadas y su tipo.

**Argumentos:**

- `parole`: palabras de la frase.
- `etichette`: etiquetas predichas por el modelo, una por palabra.

**Devuelve:** Una cadena HTML.

## <a id="scheda_modello" href="#scheda_modello">`scheda_modello`</a>

[Código fuente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/app.py#L85-L113)

```python
def scheda_modello():
```

Pestaña ①: el usuario escribe una frase y ve las entidades reconocidas, además de las métricas del modelo.

## <a id="immagine" href="#immagine">`immagine`</a>

[Código fuente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/app.py#L118-L123)

```python
def immagine(file, didascalia):
```

Muestra un gráfico guardado por [`main.py`](/TrainingDistribuito/es/main.html), o un aviso si el archivo aún no existe.

## <a id="tabella_html" href="#tabella_html">`tabella_html`</a>

[Código fuente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/app.py#L126-L137)

```python
def tabella_html(tabella):
```

Convierte la tabla de resultados a HTML.

La tabla interactiva de Streamlit (`st.dataframe`) no divide los encabezados en líneas: aquí cada salto de línea en los nombres de las columnas se convierte en un salto en el HTML.

## <a id="scheda_risultati" href="#scheda_risultati">`scheda_risultati`</a>

[Código fuente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/app.py#L140-L160)

```python
def scheda_risultati():
```

Pestaña ②: tabla de resumen y gráficos de los experimentos, leídos de `risultati/`.

## <a id="docker" href="#docker">`docker`</a>

[Código fuente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/app.py#L165-L174)

```python
def docker(*argomenti, env=None):
```

Ejecuta un comando `docker ...` y devuelve su resultado (salida y código de salida).

**Argumentos:**

- `*argomenti`: partes del comando, por ejemplo ("compose", "up", "-d").
- `env`: variables de entorno adicionales (p. ej. {"WORKER": "4"}), leídas por docker-compose.yml.

## <a id="elenco_container" href="#elenco_container">`elenco_container`</a>

[Código fuente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/app.py#L177-L183)

```python
def elenco_container():
```

Devuelve los contenedores del proyecto (nombre, servicio, estado), con el servidor en primer lugar.

## <a id="punti_dal_log" href="#punti_dal_log">`punti_dal_log`</a>

[Código fuente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/app.py#L186-L194)

```python
def punti_dal_log(log):
```

Extrae del registro del servidor los puntos (época, workers activos, F1) para el gráfico en directo.

Lee las líneas impresas por `parameter_server()`, del tipo: `t= 12.3s epoca=0.50 worker attivi=4 F1 validazione=0.556`

## <a id="stato_addestramento" href="#stato_addestramento">`stato_addestramento`</a>

[Código fuente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/app.py#L197-L210)

```python
def stato_addestramento():
```

Lee el estado del clúster.

**Devuelve:** Cuádrupla (contenedores, registro del servidor, finito, in_corso):

- `finito`: el servidor ha impreso la línea final "Fine.";
- `in_corso`: hay contenedores vivos y el entrenamiento no ha terminado. Vale también cuando se ha matado el servidor pero los workers todavía lo esperan: se puede reiniciar con «🔄 Riavvia» (Reiniciar).

## <a id="stato_cluster" href="#stato_cluster">`stato_cluster`</a>

[Código fuente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/app.py#L213-L252)

```python
@st.fragment(run_every='2s')
def stato_cluster():
```

Muestra el estado de los contenedores (con los botones para matarlos o reiniciarlos) y la evolución en directo.

## <a id="scheda_cluster" href="#scheda_cluster">`scheda_cluster`</a>

[Código fuente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/app.py#L255-L301)

```python
def scheda_cluster():
```

Pestaña ③: elección de los parámetros, inicio y parada del clúster Docker, estado en directo.

## <a id="pagina" href="#pagina">`pagina`</a>

[Código fuente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/app.py#L306-L316)

```python
def pagina():
```

Dibuja la página entera: título y tres pestañas.
