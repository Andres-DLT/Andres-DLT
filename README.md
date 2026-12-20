![Andres-DLT · AI Engineer. La matriz triangular representa qué posiciones puede consultar cada token con atención causal.](attention.svg)

# ¿Cómo compruebo lo que responde un modelo?

Construyo herramientas para seguir una predicción desde los bytes de entrada hasta la evidencia que ve el usuario. Me interesan especialmente la interpretabilidad de Transformers, la búsqueda vectorial y la evaluación de sistemas RAG.

## Tres experimentos para empezar

| Pregunta | Qué probar | Código |
| --- | --- | --- |
| ¿Dónde cambia la predicción? | [Micro-GPT](https://andres-dlt.github.io/micro-gpt-cristal/) · Compara la distribución por capa e intervén en una activación. | [Python y JavaScript](https://github.com/Andres-DLT/micro-gpt-cristal) |
| ¿Cuánto cuesta encontrar un vecino? | [Vector Atlas](https://andres-dlt.github.io/vector-atlas-3d/) · Compara HNSW con una búsqueda exhaustiva. Observa el recall junto con el número de distancias calculadas. | [Índice y pruebas](https://github.com/Andres-DLT/vector-atlas-3d) |
| ¿La cita sostiene la respuesta? | [Folio](https://folio-rag-andres-dlt.streamlit.app/) · Abre el PDF de ejemplo y pregunta «¿Cada cuánto se voltea el compost?». Contrasta **cada 14 días** con la **página 2**. | [Evaluación de recuperación](https://github.com/Andres-DLT/folio-rag/tree/main/evaluacion) |

[![Fundamenta en acción. Consulta documental con evidencia y referencias.](https://raw.githubusercontent.com/Andres-DLT/fundamenta-rag/main/docs/img/demo.png)](https://andres-dlt.github.io/fundamenta-rag/)

En [Fundamenta](https://github.com/Andres-DLT/fundamenta-rag) puedes separar dos errores frecuentes. Si la pregunta sobre dietas en Lisboa recupera la sección equivocada, revisa la búsqueda. Si recupera el párrafo correcto pero responde una cifra distinta de **60 € diarios**, revisa cómo se utilizó la evidencia.

## Portafolio

Cada título abre el repositorio. La última columna lleva a la aplicación. Algunas demos gratuitas tardan en arrancar y las aplicaciones con datos privados requieren una cuenta.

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
