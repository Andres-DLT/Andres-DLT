# Andrés · AI Engineer

Desarrollo nuevos sistemas de inteligencia artificial. Con modelos de lenguaje pequeños y motores de búsqueda estudio **qué cambia una predicción y cuánto cuesta mejorarla**. Puedes explorar mis experimentos en el navegador y reproducirlos con Python y JavaScript.

[English](EN.md) · [Los 20 proyectos y sus demos](#portafolio) · [Código de los experimentos](https://github.com/Andres-DLT/vector-atlas-3d/tree/main/experiments)

## Investigación e ingeniería

En **biotecnología y salud**, participo en investigaciones sobre el papel de la **epigenética en el cáncer y el envejecimiento**. También colaboro en proyectos de **criptografía cuántica**.

Diseño la **arquitectura y la infraestructura** de los **productos web y las aplicaciones móviles** que desarrollo. En [Certare](https://github.com/Andres-DLT/certare) uso la misma base de código para la web y Android. En [TaskFlow](https://github.com/Andres-DLT/taskflow) muestro cómo definir infraestructura con Terraform y automatizar despliegues.

## ¿Cuándo deja de ayudar una búsqueda más amplia?

En [Vector Atlas](https://andres-dlt.github.io/vector-atlas-3d/) implementé HNSW y lo comparé con una búsqueda exhaustiva. En el atlas semántico, subir `efSearch` de 8 a 72 **triplicó el trabajo sin mejorar el resultado**. En la espiral, explorar más sí recuperó vecinos que faltaban.

![Evaluaciones de distancia por consulta en el atlas semántico. Con 8 candidatos se calculan 54,67 distancias y con 72 se calculan 172,19. La búsqueda exacta calcula 160.](atlas.svg)

Medí 3.000 consultas sintéticas en tres conjuntos. El gráfico muestra las 1.000 del atlas. Cuento evaluaciones de distancia, una medida de trabajo que por sí sola no predice la latencia.

[Resultados y método](https://github.com/Andres-DLT/vector-atlas-3d/tree/main/experiments) · [Implementación de HNSW](https://github.com/Andres-DLT/vector-atlas-3d/blob/main/src/hnsw.js)

```sh
git clone --depth 1 https://github.com/Andres-DLT/vector-atlas-3d.git
cd vector-atlas-3d
node experiments/recall.mjs
```

## Dos experimentos de lenguaje

**[Micro-GPT](https://andres-dlt.github.io/micro-gpt-cristal/) · ¿Dónde aparece la variable correcta?** Abre Micro-Coder JS y sigue la posición después de `return` en Logit Lens. La probabilidad proyectada de `·total` pasa de 91,6 % tras la primera atención a 97,6 % tras el primer MLP. Para estudiar si una activación causa el cambio, prueba a restaurarla en la entrada modificada. [Modelo y pruebas de paridad](https://github.com/Andres-DLT/micro-gpt-cristal)

**[Folio](https://folio-rag-andres-dlt.streamlit.app/) · ¿Qué se pierde al mejorar una métrica?** Al sustituir palabras exactas por fragmentos, la página correcta apareció primero en 19 de 22 preguntas, frente a 17. El sistema también pasó de abstenerse correctamente en 4 de 5 preguntas sin respuesta a hacerlo en 3. Es una muestra pequeña. [Evaluación y casos de prueba](https://github.com/Andres-DLT/folio-rag/tree/main/evaluacion)

## Portafolio

<details>
<summary><strong>Ver los 20 proyectos, su código y sus demos</strong></summary>

Algunas demos gratuitas tardan en arrancar y las aplicaciones con datos privados requieren una cuenta.

### Lenguaje, búsqueda y evaluación

| Proyecto | Objetivo | Demo |
| --- | --- | --- |
| [GPT Tokenizer](https://github.com/Andres-DLT/gpt-tokenizer) | Inspeccionar cómo BPE convierte texto en identificadores compatibles con tiktoken. | [Abrir](https://andres-dlt.github.io/gpt-tokenizer/) |
| [Micro-GPT · Caja de Cristal](https://github.com/Andres-DLT/micro-gpt-cristal) | Seguir la atención causal e intervenir en las activaciones de un Transformer pequeño. | [Abrir](https://andres-dlt.github.io/micro-gpt-cristal/) |
| [Vector Atlas 3D](https://github.com/Andres-DLT/vector-atlas-3d) | Comparar el recorrido de HNSW con la búsqueda exacta en distancia, coste y recall. | [Abrir](https://andres-dlt.github.io/vector-atlas-3d/) |
| [Fundamenta](https://github.com/Andres-DLT/fundamenta-rag) | Separar la búsqueda de evidencia de la redacción de una respuesta con citas. | [Abrir](https://andres-dlt.github.io/fundamenta-rag/) |
| [Folio](https://github.com/Andres-DLT/folio-rag) | Localizar la página de un PDF que respalda cada respuesta y evaluar la recuperación. | [Abrir](https://folio-rag-andres-dlt.streamlit.app/) |

### Aprendizaje evolutivo y visión

| Proyecto | Objetivo | Demo |
| --- | --- | --- |
| [Carreteras Neuronales](https://github.com/Andres-DLT/carreteras-neuronales) | Observar cómo evoluciona la conducción de una población en circuitos dibujados a mano. | [Abrir](https://andres-dlt.github.io/carreteras-neuronales/) |
| [Criaturas Evolutivas](https://github.com/Andres-DLT/criaturas-evolutivas) | Explorar cómo la forma del cuerpo y el controlador neuronal evolucionan juntos. | [Abrir](https://andres-dlt.github.io/criaturas-evolutivas/) |
| [Ave del Paraíso](https://github.com/Andres-DLT/ave-del-paraiso-sobel) | Usar la dirección del gradiente de una imagen para dibujar contornos con caracteres. | [Abrir](https://andres-dlt.github.io/ave-del-paraiso-sobel/) |

### Sistemas distribuidos y plataformas

| Proyecto | Objetivo | Demo |
| --- | --- | --- |
| [Raft Chaos Lab](https://github.com/Andres-DLT/raft-chaos-lab) | Aislar un líder y observar cuándo el clúster vuelve a confirmar escrituras. | [Abrir](https://andres-dlt.github.io/raft-chaos-lab/) |
| [Tinta](https://github.com/Andres-DLT/tinta) | Editar un documento entre dos sesiones con permisos y estado compartido. | [Abrir](https://tinta-docs.vercel.app) |
| [Acortador de URL](https://github.com/Andres-DLT/url-shortener) | Redirigir enlaces y procesar estadísticas de clics mediante Redis Streams. | [Abrir](https://url-shortener-ya5t.onrender.com) |
| [TaskFlow](https://github.com/Andres-DLT/taskflow) | Estudiar el despliegue de una aplicación con CI/CD, infraestructura y observabilidad. | [Abrir](https://taskflow-web-e5dk.onrender.com) |
| [Repo Metropolis](https://github.com/Andres-DLT/repo-metropolis) | Recorrer archivos, dependencias e historial de GitHub como una ciudad en 3D. | [Abrir](https://andres-dlt.github.io/repo-metropolis/) |

### Simulación y gráficos

| Proyecto | Objetivo | Demo |
| --- | --- | --- |
| [Radiance Sand](https://github.com/Andres-DLT/radiance-sand) | Combinar simulación de partículas con iluminación por Radiance Cascades en WebGL2. | [Abrir](https://andres-dlt.github.io/radiance-sand/) |
| [Aplasta Ciudad](https://github.com/Andres-DLT/aplasta-ciudad) | Simular destrucción urbana en un arcade 3D con estética de acuarela. | [Abrir](https://andres-dlt.github.io/aplasta-ciudad/) |

### Productos y aplicaciones web

| Proyecto | Objetivo | Demo |
| --- | --- | --- |
| [Job Tracker](https://github.com/Andres-DLT/job-tracker) | Relacionar el historial de candidaturas, la tasa de respuesta y los recordatorios. | [Abrir](https://job-tracker-gilt-chi.vercel.app) |
| [Pulso](https://github.com/Andres-DLT/pulso-mercado) | Comparar series de precios, volatilidad e indicadores técnicos desde un panel. | [Abrir](https://pulso-mercado.vercel.app) |
| [Certare](https://github.com/Andres-DLT/certare) | Publicar un catálogo bilingüe de servicios tecnológicos en web y Android. | [Abrir](https://certare.web.app) |
| [TCT$RK](https://github.com/Andres-DLT/tctsrk) | Separar la selección de tallas del cálculo de precios y la confirmación de pagos. | [Abrir](https://tctsrk.andresdlt.chatgpt.site) |
| [Online Store](https://github.com/Andres-DLT/online-store) | Mantener un carrito en el navegador y recalcular el envío al cambiar cantidades. | [Abrir](https://online-store-nine-topaz.vercel.app) |

</details>
