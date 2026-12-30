# Andrés · Ingeniería de inteligencia artificial

[Portafolio interactivo](https://andres-dlt.github.io/?lang=es) · [Perfil en inglés](README.md) · [Directorio de los 22 proyectos](README.md#portfolio)

Desarrollo herramientas de búsqueda y modelos de lenguaje con Python y JavaScript. Me interesa medir cuándo falla una respuesta, qué cambia una predicción y cuánto cuesta recuperar información con mayor precisión.

## Tres recorridos para evaluar mi trabajo

| Proyecto | Qué puedes comprobar | Código |
| --- | --- | --- |
| [Folio](https://folio-rag-andres-dlt.streamlit.app/) | Abre un PDF de ejemplo, haz una pregunta y compara la respuesta con la página citada. Después pregunta por un dato ausente. | [Evaluación](https://github.com/Andres-DLT/folio-rag/tree/main/evaluacion) |
| [Vector Atlas](https://andres-dlt.github.io/vector-atlas-3d/?lang=es) | Amplía la búsqueda y compara cuántas distancias calcula para encontrar los ocho vecinos exactos. | [Experimento](https://github.com/Andres-DLT/vector-atlas-3d/tree/main/experiments) |
| [Tinta](https://tinta-docs.vercel.app/demo) | Escribe mientras simulas la actividad de otro editor. Puedes probarlo sin registro. | [Servidor colaborativo](https://github.com/Andres-DLT/tinta/tree/main/server) |

## Qué aprendí al medir los resultados

En el conjunto semántico de Vector Atlas, aumentar `efSearch` de 8 a 72 elevó el promedio de evaluaciones de distancia de 49,34 a 129,51 por consulta. El índice recuperó los ocho vecinos exactos en ambos casos. El gráfico refleja el trabajo del algoritmo sobre 1.000 consultas sintéticas. Para conocer la latencia de un servicio hacen falta otras mediciones.

![Evaluaciones de distancia por consulta con distintos valores de efSearch](atlas.svg)

En Folio, la búsqueda por fragmentos de caracteres situó la página correcta en primer lugar en 19 de 22 preguntas, frente a 17 con palabras completas. Al mismo tiempo, se abstuvo correctamente en 3 de 5 preguntas sin respuesta, frente a 4. La muestra es pequeña y los dos criterios importan al elegir el buscador.

## Otros campos

En [Micro-GPT](https://andres-dlt.github.io/micro-gpt-cristal/?lang=es) puedes seguir una predicción capa por capa. En [Raft Chaos Lab](https://andres-dlt.github.io/raft-chaos-lab/?lang=es) puedes aislar al líder de un grupo de servidores y observar la elección de un sustituto. [TaskFlow](https://github.com/Andres-DLT/taskflow) muestra cómo organizo las pruebas, los contenedores y el despliegue de una aplicación web.
