---
title: "main"
---

Experimentos de entrenamiento distribuido para la NER con CoNLL-2003: medidas, tablas y gráficos.

Ejemplos:

```text
python main.py                                           # comparación completa (~30-45 min con 4 núcleos)
python main.py --worker 1 2 --ripetizioni 1 --epoche 1   # prueba rápida
python main.py --esperimento lento --epoche 2            # síncrono frente a asíncrono con un worker lento
python main.py --esperimento guasti --epoche 2           # un worker muere durante el entrenamiento
python main.py --esperimento modello --epoche 10         # guarda el modelo para la interfaz gráfica
```

Todos los resultados (CSV, gráficos, modelo) se guardan en la carpeta `risultati/`.

## <a id="STRATEGIE" href="#STRATEGIE">`STRATEGIE`</a>

[Código fuente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/main.py#L28-L28)

```python
STRATEGIE = ["ps_sincrona", "ps_asincrona", "allreduce"]
```

Las tres estrategias comparadas: parameter server síncrono, asíncrono y all-reduce.

## <a id="COLONNE" href="#COLONNE">`COLONNE`</a>

[Código fuente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/main.py#L31-L32)

```python
COLONNE = ["strategia", "worker", "tempo_epoca", "frasi_al_secondo", "speedup", "efficienza",
           "quota_calcolo", "staleness", "tempo_a_soglia", "f1_test", "precisione", "richiamo"]
```

Columnas de la tabla de resumen (`risultati/riepilogo.csv`).

## <a id="esegui" href="#esegui">`esegui`</a>

[Código fuente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/main.py#L38-L55)

```python
def esegui(strategia, esempi, n_parole, n, a, seme=0, **opzioni):
```

Ejecuta un entrenamiento con la estrategia indicada.

**Argumentos:**

- `strategia`: uno de los nombres de [`STRATEGIE`](#STRATEGIE).
- `esempi, n_parole`: datos y tamaño del vocabulario.
- `n`: número de workers.
- `a`: argumentos de la línea de comandos (epoche, batch, lr).
- `seme`: semilla aleatoria de la repetición.
- `**opzioni`: opciones adicionales del parameter server (lenti, guasti, elastico).

**Devuelve:** El diccionario de los resultados (véase [`misure.risultato()`](/TrainingDistribuito/es/misure.html#risultato)).

## <a id="confronto" href="#confronto">`confronto`</a>

[Código fuente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/main.py#L58-L73)

```python
def confronto(esempi, n_parole, a):
```

Experimento principal: cada estrategia con cada número de workers, repetida con semillas distintas.

Imprime el progreso y después la tabla de resumen, y guarda los CSV y los gráficos.

## <a id="riga" href="#riga">`riga`</a>

[Código fuente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/main.py#L76-L91)

```python
def riga(strategia, n, seme, r, epoche):
```

Transforma los resultados de un solo entrenamiento en una fila de la tabla.

**Devuelve:** Diccionario con las medidas del entrenamiento (una fila de `risultati/esecuzioni.csv`).

## <a id="media_dev" href="#media_dev">`media_dev`</a>

[Código fuente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/main.py#L96-L99)

```python
def media_dev(gruppo, chiave):
```

Devuelve la media y la desviación estándar del valor `chiave` en las filas del grupo.

## <a id="statistiche" href="#statistiche">`statistiche`</a>

[Código fuente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/main.py#L102-L136)

```python
def statistiche(esecuzioni, lista_worker):
```

Resume las repeticiones: media ± desviación estándar por (estrategia, número de workers).

Calcula también el speedup, la eficiencia y el tiempo hasta el umbral, respecto a una referencia común: el all-reduce con 1 worker, es decir, un solo proceso que de hecho no se comunica.

**Devuelve:** Terna (tabla, tiempo por época de la referencia, umbral de F1 usado para el tiempo hasta el umbral).

## <a id="stampa_e_salva" href="#stampa_e_salva">`stampa_e_salva`</a>

[Código fuente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/main.py#L139-L148)

```python
def stampa_e_salva(esecuzioni, tabella, t_base, soglia):
```

Imprime la tabla de resumen y guarda los dos archivos CSV (detalle y resumen).

## <a id="grafici_confronto" href="#grafici_confronto">`grafici_confronto`</a>

[Código fuente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/main.py#L153-L170)

```python
def grafici_confronto(esecuzioni, tabella, lista_worker):
```

Dibuja los gráficos de la comparación: speedup y calidad en el tiempo.

## <a id="curve" href="#curve">`curve`</a>

[Código fuente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/main.py#L173-L188)

```python
def curve(titolo, file, prove, esempi, n_parole, a):
```

Ejecuta algunas variantes y dibuja sus curvas F1-tiempo (experimentos "lento" y "guasti" (fallos)).

**Argumentos:**

- `titolo, file`: título del gráfico y nombre del archivo PNG.
- `prove`: lista de ternas (nombre que se muestra, estrategia, opciones del parameter server).
- `esempi, n_parole, a`: datos y argumentos de la línea de comandos.

## <a id="disegna" href="#disegna">`disegna`</a>

[Código fuente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/main.py#L191-L193)

```python
def disegna(storia, etichetta, stile='.-'):
```

Dibuja la curva del F1 de validación en función del tiempo de entrenamiento.

## <a id="salva_grafico" href="#salva_grafico">`salva_grafico`</a>

[Código fuente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/main.py#L196-L200)

```python
def salva_grafico(titolo, file):
```

Completa el gráfico actual (título, cuadrícula, leyenda) y lo guarda en `risultati/`.

## <a id="salva_modello" href="#salva_modello">`salva_modello`</a>

[Código fuente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/main.py#L203-L208)

```python
def salva_modello(r, epoche):
```

Guarda los pesos y las métricas del modelo entrenado, usados por la interfaz gráfica ([`app.py`](/TrainingDistribuito/es/app.html)).

## <a id="salva_csv" href="#salva_csv">`salva_csv`</a>

[Código fuente](https://github.com/giuseppe-macario/TrainingDistribuito/blob/main/main.py#L211-L217)

```python
def salva_csv(file, righe):
```

Guarda una lista de diccionarios como archivo CSV (las claves se convierten en las columnas).
