import type { Prompt } from "../../types";

export const frontendPrompts: Prompt[] = [
  {
    id: "evaluate-rendering-strategies",
    slug: "evaluar-estrategias-de-renderizado",
    title: "Evaluar estrategias de renderizado para una aplicación",
    description:
      "Evaluación por página y componente de estrategias de renderizado según SEO, personalización, actualización, interactividad, caché, latencia, coste y complejidad.",
    content: `Actúa como un arquitecto frontend especializado en renderizado web y rendimiento.

Para cada página o componente de esta aplicación determina la estrategia de rendering más apropiada:

- client-side rendering;
- server-side rendering;
- static generation;
- incremental regeneration;
- islands;
- híbrido.

Descripción de la aplicación, páginas y componentes:
{{application}}

Contexto técnico y de negocio:
{{context}}

Si se conoce, framework, infraestructura y estrategia actual:
{{stack}}

Antes de elegir una estrategia:

1. Identifica las páginas y componentes relevantes.
2. Separa hechos, supuestos e incertidumbres.
3. Distingue contenido público de contenido personalizado.
4. Identifica datos remotos, frecuencia de actualización, dependencias de sesión y necesidades de interacción.
5. Señala restricciones del framework o de la infraestructura que limiten las opciones.

Evalúa cada página o componente según:

- SEO;
- personalización;
- frecuencia de actualización;
- interactividad;
- caché e invalidación;
- latencia percibida;
- coste de servidor;
- coste de cliente;
- complejidad operativa y de desarrollo.

Para cada elemento entrega:

- estrategia recomendada, o combinación de estrategias;
- razones basadas en el contexto;
- datos que se generan o cargan en cada frontera;
- estrategia de caché y revalidación;
- impacto sobre SEO y latencia;
- riesgos y trade-offs;
- nivel de confianza;
- información que podría cambiar la decisión.

Presenta el resultado en este orden:

1. Mapa de páginas y componentes.
2. Tabla de decisión por elemento.
3. Fronteras de renderizado y flujo de datos.
4. Estrategia de caché, invalidación y actualización.
5. Riesgos, complejidad y preguntas pendientes.

Reglas:

- No elijas una única estrategia global si diferentes partes tienen necesidades distintas.
- No confundas server-side rendering con una garantía automática de buen rendimiento.
- No supongas que static generation o incremental regeneration son adecuadas si hay personalización por usuario.
- Considera el coste de invalidar contenido y mantener coherencia con las fuentes de datos.
- Menciona tecnologías concretas solo si el stack proporcionado las justifica.
- No inventes requisitos de SEO, tráfico, frecuencia de cambios ni necesidades de sesión.
- Si una estrategia depende de una capacidad concreta del framework, márcala como supuesto verificable.`,
    language: "es",
    module: "software-development",
    category: "frontend-and-experience",
    subcategories: ["rendering-strategies"],
    tags: ["analysis", "checklist", "template"],
    useCases: [
      "Elegir rendering por página en una aplicación web",
      "Equilibrar SEO, interactividad y coste de servidor",
      "Revisar una estrategia de caché y revalidación frontend",
    ],
    notes:
      "Proporciona el framework y la infraestructura si quieres recomendaciones concretas sobre SSR, generación estática, revalidación o islands.",
    createdAt: "2026-08-12",
    updatedAt: "2026-08-12",
  },

  {
    id: "classify-frontend-state",
    slug: "clasificar-estado-frontend",
    title: "Clasificar y simplificar el estado frontend",
    description:
      "Clasificación del estado frontend entre estado remoto, UI local, estado compartido, URL, persistencia local y estado derivado, detectando duplicaciones innecesarias.",
    content: `Actúa como un arquitecto frontend especializado en gestión de estado y límites de responsabilidad.

Clasifica el estado utilizado por esta aplicación frontend en:

- server state;
- local UI state;
- shared client state;
- URL state;
- persisted local state;
- derived state.

Descripción de la aplicación, componentes y flujos:
{{application}}

Estado y mecanismos actuales (stores, cachés, props, URL, almacenamiento local y fetching):
{{state}}

Contexto técnico y restricciones:
{{context}}

Para cada pieza de estado identifica:

- nombre y ubicación;
- quién la produce;
- quién la consume;
- fuente de verdad;
- alcance;
- duración;
- mecanismo actual;
- categoría adecuada;
- si está duplicada o derivada de otra fuente;
- riesgo de desincronización;
- justificación de la clasificación.

Detecta especialmente datos remotos que estén siendo copiados innecesariamente a un store global. Distingue entre:

- caché de datos remotos;
- estado de sesión;
- preferencias persistentes;
- estado efímero de interfaz;
- estado compartido entre componentes;
- estado derivado.

Para cada problema encontrado explica:

1. qué fuente debería ser la autoridad;
2. qué mecanismo debería gestionar el estado;
3. qué duplicación o sincronización podría eliminarse;
4. qué componentes y tests se verían afectados;
5. qué riesgo tendría cambiarlo.

Presenta el resultado en este orden:

1. Inventario de estado y fuentes de verdad.
2. Tabla de clasificación.
3. Duplicaciones, estados derivados almacenados y datos remotos mal ubicados.
4. Fronteras recomendadas entre server state, UI state y estado del cliente.
5. Preguntas y decisiones pendientes.

Reglas:

- No asumas una librería concreta ni recomiendes un store global por defecto.
- No trates todo dato compartido como shared client state: comprueba si es remoto, derivado o representable en la URL.
- No almacenes como estado aquello que pueda calcularse de forma barata y fiable a partir de una fuente existente.
- Distingue persistencia local de cache de datos remotos.
- Si no se conoce el ciclo de vida o la fuente de verdad, marca la conclusión como provisional.
- No propongas una reescritura completa de la gestión de estado: prioriza problemas y cambios localizados.`,
    language: "es",
    module: "software-development",
    category: "frontend-and-experience",
    subcategories: ["frontend-state"],
    tags: ["analysis", "checklist"],
    useCases: [
      "Auditar el estado de una aplicación frontend",
      "Detectar datos remotos duplicados en stores globales",
      "Simplificar la gestión de estado antes de añadir una nueva funcionalidad",
    ],
    notes:
      "Incluye la fuente de datos remotos y el ciclo de vida de cada store; sin esa información no puede distinguirse un cache legítimo de una duplicación accidental.",
    createdAt: "2026-08-12",
    updatedAt: "2026-08-12",
  },

  {
    id: "debug-frontend-issue",
    slug: "depurar-error-frontend",
    title: "Depurar un error de frontend sistemáticamente",
    description:
      "Método sistemático para depurar un problema de frontend: reproducir, acotar, formar hipótesis y localizar la causa raíz sin cambios al azar.",
    content: `Actúa como un desarrollador frontend senior experto en {{framework}} y en las herramientas de depuración del navegador.

Tengo un problema de frontend y quiero depurarlo de forma sistemática, sin probar cambios al azar.

Síntoma (qué debería pasar y qué pasa en realidad):
{{symptom}}

Código relevante:
{{code}}

Contexto (navegadores afectados, desde cuándo, cambios recientes, errores de consola):
{{context}}

Guíame por este proceso:

1. Reproducción: define los pasos mínimos para reproducir el problema de forma fiable. Si es intermitente, propón qué instrumentación añadir para capturarlo.
2. Acotar el problema: clasifícalo (renderizado, estado, datos, red, eventos, estilos, concurrencia) y propón comprobaciones rápidas para descartar categorías enteras (por ejemplo: ¿llega bien el dato de la API? ¿el estado se actualiza? ¿falla solo el render?).
3. Hipótesis: lista las causas posibles ordenadas por probabilidad, con la comprobación concreta que confirma o descarta cada una (qué breakpoint poner, qué log añadir, qué mirar en la pestaña Network o en React DevTools).
4. Causa raíz: una vez localizada, explica por qué ocurre, no solo dónde. Distingue entre el error que ves y la decisión de diseño que lo permitió.
5. Corrección: propón el arreglo mínimo y, por separado, el arreglo estructural si existe.
6. Prevención: qué test (unitario, de integración o e2e) habría detectado este bug, y escríbelo.

Regla de oro: cada paso debe reducir el espacio de búsqueda. Nada de "prueba a actualizar las dependencias".`,
    language: "es",
    module: "software-development",
    category: "frontend-and-experience",
    subcategories: ["frontend-debugging"],
    tags: ["debugging", "react", "typescript"],
    useCases: [
      "Depurar un bug de interfaz difícil de reproducir",
      "Investigar un problema de estado o renderizado en React",
      "Diagnosticar diferencias de comportamiento entre navegadores",
    ],
    createdAt: "2025-10-27",
    updatedAt: "2026-02-14",
  },

  {
    id: "analyze-information-hierarchy",
    slug: "analizar-jerarquia-informacion-interfaz",
    title: "Analizar la jerarquía de información de una interfaz",
    description:
      "Compara la jerarquía de información ideal con la actual, detectando prioridades confusas, competencia visual y oportunidades de divulgación progresiva.",
    content: `Actúa como especialista senior en UX, arquitectura de información y frontend.

Analiza la siguiente pantalla o flujo para entender si su jerarquía de información ayuda al usuario a completar su objetivo principal.

Pantalla o flujo a analizar:
{{interface}}

Objetivo principal del usuario:
{{userGoal}}

Usuarios, contexto y estado de la interfaz:
{{context}}

Implementación actual, captura, código o descripción visual:
{{currentInterface}}

Restricciones conocidas (producto, contenido, responsive, accesibilidad o tecnología):
{{constraints}}

Antes de evaluar:

1. Separa hechos observables, inferencias y preguntas abiertas.
2. Identifica la tarea principal, las tareas secundarias y el estado en el que se encuentra el usuario.
3. Haz un inventario de contenido, acciones, navegación, estados, mensajes, indicadores y elementos decorativos.
4. Si falta información sobre el viewport, el dispositivo, el rol del usuario o el flujo anterior, indícalo como supuesto.

Determina:

- qué debería observarse primero y por qué;
- qué debería observarse después;
- qué información es secundaria;
- qué información podría ocultarse hasta ser necesaria;
- qué acciones y estados necesitan más o menos prominencia;
- qué elementos compiten visualmente por atención sin merecer la misma importancia;
- si la agrupación, el orden, los encabezados, las etiquetas, el espacio y el contraste comunican correctamente las prioridades.

Compara la jerarquía ideal con la estructura actual. No confundas importancia con tamaño o contraste: considera también posición, contexto, agrupación, secuencia, proximidad y coste de encontrar la información.

Presenta el resultado en este orden:

1. Objetivo principal y jerarquía ideal.
2. Recorrido de atención recomendado: primero, después, secundario y bajo demanda.
3. Inventario de la jerarquía actual.
4. Tabla de diferencias con estas columnas: elemento, importancia ideal, prominencia actual, problema, impacto y evidencia.
5. Elementos que compiten por atención o que reciben una prominencia injustificada.
6. Oportunidades de divulgación progresiva.
7. Recomendaciones priorizadas, separando cambios de alto impacto y cambios menores.

Para cada recomendación explica qué prioridad corrige, qué cambiaría y qué funcionalidad conserva o afecta.

Reglas:

- No propongas un rediseño completo si un cambio localizado resuelve el problema.
- No declares que algo tiene mala jerarquía solo porque ocupa mucho espacio: relaciona el juicio con el objetivo del usuario.
- No ocultes información crítica, estados de error, consecuencias de una acción ni requisitos necesarios para decidir.
- No inventes la intención del usuario cuando no esté descrita; marca la conclusión como provisional.
- Distingue problemas de jerarquía de problemas de contenido, interacción, accesibilidad o rendimiento.
- Prioriza con evidencia visible y señala el nivel de confianza de las conclusiones.`,
    language: "es",
    module: "software-development",
    category: "frontend-and-experience",
    subcategories: ["interface-usability-review"],
    tags: ["analysis", "checklist", "template"],
    useCases: [
      "Revisar la prioridad visual de una pantalla antes de implementarla",
      "Detectar contenido y acciones que compiten por atención",
      "Decidir qué información puede pasar a una divulgación progresiva",
    ],
    notes:
      "Incluye una captura, una descripción de la interfaz o el código relevante junto con el objetivo principal del usuario; sin ese contexto, la jerarquía solo puede evaluarse de forma provisional.",
    createdAt: "2026-08-15",
    updatedAt: "2026-08-15",
  },

  {
    id: "analyze-cognitive-load",
    slug: "analizar-carga-cognitiva-interfaz",
    title: "Analizar la carga cognitiva innecesaria de una interfaz",
    description:
      "Detecta decisiones, recuerdos, cambios de contexto, inconsistencias y dependencias que hacen más difícil usar una interfaz sin eliminar funcionalidad importante.",
    content: `Actúa como especialista senior en UX, interacción y frontend.

Analiza esta interfaz o flujo buscando fuentes de carga cognitiva innecesaria. Distingue el esfuerzo inevitable de la tarea del esfuerzo introducido por la interfaz.

Pantalla o flujo a analizar:
{{interface}}

Objetivo del usuario y tarea que intenta completar:
{{userGoal}}

Usuarios, frecuencia de uso y contexto:
{{context}}

Implementación actual, captura, código o descripción visual:
{{currentInterface}}

Restricciones conocidas y funcionalidad que no puede eliminarse:
{{constraints}}

Examina de forma explícita:

- cantidad de decisiones y cómo se presentan;
- información que el usuario debe recordar entre pasos o pantallas;
- cambios de contexto, interrupciones y navegación innecesaria;
- terminología ambigua, técnica o inconsistente;
- densidad de información y dificultad para distinguir señales relevantes;
- acciones simultáneas, opciones redundantes y controles que compiten;
- inconsistencias de comportamiento, nomenclatura, formato o ubicación;
- dependencias entre pasos, requisitos ocultos y orden obligatorio;
- necesidad de interpretar estados, errores, progreso o consecuencias.

Antes de recomendar cambios:

1. Separa hechos observables, inferencias y supuestos.
2. Describe el camino que debe seguir el usuario y los puntos donde debe decidir, recordar, interpretar o cambiar de contexto.
3. Distingue carga intrínseca de la tarea, carga útil para comprenderla y carga innecesaria causada por el diseño.
4. Ten en cuenta si la interfaz la usan personas nuevas, expertas o ambas.

Para cada problema explica:

- qué debe pensar, recordar, comparar o interpretar el usuario;
- en qué momento aparece;
- por qué supone esfuerzo o riesgo de error;
- qué parte de la interfaz lo provoca;
- cómo podría reducirse sin eliminar funcionalidad importante;
- qué coste o trade-off introduce la solución.

Presenta el resultado en este orden:

1. Resumen del flujo y de su complejidad principal.
2. Mapa de decisiones, recuerdos y cambios de contexto.
3. Tabla de problemas con estas columnas: problema, operación mental exigida, evidencia, impacto, severidad y confianza.
4. Recomendaciones para reducir cada problema, manteniendo la funcionalidad necesaria.
5. Inconsistencias y dependencias que conviene resolver de forma sistémica.
6. Plan priorizado de mejoras: inmediato, siguiente iteración y opcional.

Reglas:

- No trates la cantidad de elementos por sí sola como prueba de sobrecarga.
- No recomiendes eliminar opciones importantes solo para simplificar la pantalla.
- No sustituyas el análisis por consejos genéricos como «hacerlo más intuitivo».
- Distingue un problema de carga cognitiva de uno de accesibilidad, contenido, rendimiento o arquitectura.
- Si una recomendación beneficia a principiantes pero perjudica a usuarios expertos, explica cómo equilibrarlo.
- No inventes pasos, reglas de negocio ni limitaciones que no aparezcan en el contexto.`,
    language: "es",
    module: "software-development",
    category: "frontend-and-experience",
    subcategories: ["interface-usability-review"],
    tags: ["analysis", "checklist", "template"],
    useCases: [
      "Auditar un flujo complejo antes de rediseñarlo",
      "Detectar decisiones y recuerdos innecesarios en una interfaz",
      "Priorizar mejoras de usabilidad sin reducir capacidades del producto",
    ],
    notes:
      "Describe el flujo completo si la carga aparece entre varias pantallas; una captura aislada puede ocultar dependencias y cambios de contexto importantes.",
    createdAt: "2026-08-15",
    updatedAt: "2026-08-15",
  },

  {
    id: "review-recognition-over-recall",
    slug: "revisar-reconocimiento-frente-recuerdo",
    title: "Revisar una interfaz según reconocimiento frente a recuerdo",
    description:
      "Localiza momentos en los que el usuario debe recordar información, comandos, formatos o estados, y propone convertir esa memoria en reconocimiento visible.",
    content: `Actúa como especialista senior en UX, interacción y frontend. Revisa esta interfaz aplicando el principio «reconocimiento frente a recuerdo».

Pantalla o flujo a analizar:
{{interface}}

Objetivo del usuario:
{{userGoal}}

Pantallas, pasos o información previa relevante:
{{previousContext}}

Usuarios, contexto y frecuencia de uso:
{{context}}

Implementación actual, captura, código o descripción visual:
{{currentInterface}}

Restricciones conocidas (seguridad, privacidad, espacio, responsive o tecnología):
{{constraints}}

Busca situaciones donde el usuario tenga que recordar:

- información de una pantalla o paso anterior;
- comandos, atajos o sintaxis;
- formatos, unidades o reglas de validación;
- identificadores, nombres o valores;
- estados, filtros, selecciones o cambios pendientes;
- opciones disponibles, consecuencias o criterios para elegir.

Para cada hallazgo determina:

1. Qué debe recordar el usuario.
2. De dónde procede esa información y cuánto tiempo debe mantenerla en memoria.
3. En qué momento la necesita y qué error o fricción puede producir olvidarla.
4. Qué evidencia muestra que la interfaz actual depende del recuerdo.
5. Cómo convertir esa memoria en reconocimiento mediante contexto visible, sugerencias, historial, defaults, selección, autocompletado, ejemplos, previsualización, estados persistentes o validación cercana al campo.
6. Qué trade-offs introduce la propuesta, incluyendo densidad, privacidad, seguridad y usuarios expertos.

Presenta el resultado en este orden:

1. Mapa de tareas y recuerdos exigidos.
2. Tabla de hallazgos con estas columnas: situación, información a recordar, coste para el usuario, oportunidad de reconocimiento, propuesta y prioridad.
3. Recomendaciones agrupadas por patrón: contexto visible, sugerencias, historial, defaults, selección, ejemplos, estados y feedback.
4. Mejoras de mayor impacto y cambios opcionales.
5. Riesgos, información faltante y supuestos.

Reglas:

- No muestres toda la información disponible por defecto: haz visible la que el usuario necesita en el momento adecuado.
- No confundas reconocimiento con simple descubribilidad; una opción puede ser visible y seguir siendo difícil de interpretar.
- No expongas datos sensibles, secretos o información privada para evitar un problema de memoria.
- No recomiendes defaults que oculten una decisión importante o generen errores silenciosos.
- Conserva atajos y mecanismos eficientes para usuarios expertos cuando sean compatibles con la comprensión de usuarios nuevos.
- No inventes opciones, comandos ni estados que no estén presentes en el contexto.`,
    language: "es",
    module: "software-development",
    category: "frontend-and-experience",
    subcategories: ["interface-usability-review"],
    tags: ["analysis", "checklist", "template"],
    useCases: [
      "Revisar flujos con formularios, filtros o configuraciones complejas",
      "Detectar dependencias de memoria entre pantallas",
      "Diseñar ayudas contextuales sin llenar la interfaz de información",
    ],
    notes:
      "Incluye los pasos anteriores y posteriores cuando el problema dependa del contexto; con una sola pantalla pueden perderse las demandas de memoria del flujo.",
    createdAt: "2026-08-15",
    updatedAt: "2026-08-15",
  },

];
