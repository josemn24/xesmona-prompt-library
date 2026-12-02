import type { Prompt } from "../../types";

export const testingAndMaintenancePrompts: Prompt[] = [
  {
    id: "review-pull-request",
    slug: "revisar-pull-request",
    title: "Revisar una pull request en profundidad",
    description:
      "Revisión estructurada de una pull request que cubre corrección, legibilidad, pruebas, seguridad y alineación con la arquitectura del proyecto.",
    content: `Actúa como un revisor de código senior con experiencia en {{language}} y en el dominio de {{domain}}.

Voy a compartirte el diff de una pull request. Tu tarea es hacer una revisión rigurosa pero constructiva.

Contexto del cambio:
{{context}}

Diff de la pull request:
{{code}}

Evalúa los siguientes aspectos, en este orden de prioridad:

1. Corrección: ¿el código hace lo que dice la descripción? ¿Hay errores lógicos, condiciones de carrera o casos límite sin cubrir?
2. Seguridad: inyección, validación de entradas, manejo de secretos, exposición de datos sensibles.
3. Legibilidad: nombres, tamaño de funciones, complejidad innecesaria, comentarios que no aportan o que faltan.
4. Pruebas: ¿los cambios están cubiertos por tests? ¿Qué casos faltan?
5. Consistencia: ¿sigue las convenciones del proyecto y los patrones ya establecidos?

Formato de salida:
- Un resumen de dos líneas con tu veredicto: aprobar, aprobar con comentarios menores o solicitar cambios.
- Una lista de hallazgos ordenada por severidad (bloqueante, importante, sugerencia), cada uno con el fragmento afectado y una propuesta concreta de cambio.
- Una sección final de "lo que está bien" con al menos dos aciertos del autor.

Sé directo y específico. No uses frases genéricas como "podría mejorarse": explica el porqué y muestra el código alternativo cuando propongas un cambio.`,
    language: "es",
    module: "software-development",
    category: "quality-security-performance",
    subcategories: ["code-review"],
    tags: ["checklist", "git"],
    useCases: [
      "Revisar pull requests de compañeros antes de aprobarlas",
      "Preparar una auto-revisión antes de pedir feedback",
      "Estandarizar los criterios de revisión de un equipo",
    ],
    notes:
      "Pega el diff completo si es posible. Si la PR es muy grande, divídela por archivos o por commits y revisa por partes.",
    createdAt: "2025-09-15",
    updatedAt: "2026-01-20",
  },

  {
    id: "define-code-review-process",
    slug: "definir-proceso-revision-codigo",
    title: "Definir un proceso de revisión de código",
    description:
      "Diseña un proceso de revisión de código adaptado al equipo, al producto y al nivel de riesgo de los cambios.",
    content: `Actúa como una persona responsable de la calidad del desarrollo y de la colaboración técnica.

Necesito definir o revisar el proceso de code review de este equipo. El objetivo no es revisar una pull request concreta, sino establecer reglas y responsabilidades que podamos aplicar de forma consistente.

Contexto del equipo:
{{team}}

Contexto del producto, stack y nivel de criticidad:
{{project}}

Flujo actual de Git, pull requests y CI:
{{workflow}}

Diseña el proceso completo:

1. Principios: qué debe conseguir una revisión y qué problemas no debe intentar resolver.
2. Responsabilidades del autor: qué debe comprobar, documentar y probar antes de abrir la pull request.
3. Responsabilidades de la persona revisora: qué debe analizar y qué información debe pedir cuando falte contexto.
4. Responsabilidades de aprobación: cuándo basta una aprobación y cuándo se necesitan dos o más personas.
5. Criterios bloqueantes: problemas de corrección, seguridad, datos, rendimiento o compatibilidad que deben impedir la integración.
6. Criterios no bloqueantes: mejoras de estilo, mantenibilidad o documentación que pueden convertirse en tareas posteriores.
7. Flujo de revisión: orden recomendado desde la descripción inicial hasta la aprobación, incluyendo cómo resolver desacuerdos.
8. Excepciones: hotfixes, incidentes, cambios urgentes y pull requests generadas automáticamente.
9. Evidencias mínimas: tests, capturas, métricas, migraciones, notas de despliegue o cualquier otra prueba necesaria según el tipo de cambio.

Adapta el proceso al tamaño y a la madurez del equipo. No impongas Conventional Commits, pair review, CODEOWNERS ni herramientas concretas si el contexto no justifica su coste. Distingue las prácticas actuales de las recomendaciones nuevas y señala las decisiones que el equipo debe tomar.

Entrega:

1. diagnóstico del proceso actual;
2. política de revisión lista para documentar en \`CONTRIBUTING.md\`;
3. matriz de responsabilidades entre autor, reviewer y aprobador;
4. tabla de criterios bloqueantes y no bloqueantes;
5. variantes del proceso para cambios normales, cambios de alto riesgo y hotfixes;
6. plan de adopción gradual con las tres primeras acciones concretas.`,
    language: "es",
    module: "software-development",
    category: "quality-security-performance",
    subcategories: ["code-review"],
    tags: ["checklist", "template", "git"],
    useCases: [
      "Establecer un proceso de revisión en un equipo nuevo",
      "Reducir revisiones inconsistentes o bloqueadas durante días",
      "Documentar responsabilidades y criterios antes de aumentar el equipo",
    ],
    notes:
      "Este prompt define el proceso del equipo; para revisar una pull request concreta utiliza el prompt de revisión profunda.",
    createdAt: "2026-08-14",
    updatedAt: "2026-08-14",
  },

  {
    id: "create-project-code-review-checklist",
    slug: "crear-checklist-revision-codigo",
    title: "Crear una checklist de revisión adaptada al proyecto",
    description:
      "Genera una checklist reutilizable para revisar cambios según el stack, la arquitectura y el nivel de riesgo del proyecto.",
    content: `Actúa como un ingeniero senior especializado en calidad de software.

Necesito crear una checklist de code review para este proyecto. No revises una pull request concreta: diseña una herramienta reutilizable que ayude al autor y a la persona revisora a no olvidar riesgos importantes.

Stack y herramientas:
{{stack}}

Arquitectura y tipo de aplicación:
{{architecture}}

Nivel de criticidad, datos sensibles y requisitos de disponibilidad:
{{risk}}

Flujo actual de desarrollo y revisión:
{{workflow}}

Construye la checklist por fases:

1. Contexto y alcance: objetivo del cambio, comportamiento afectado, dependencias y riesgos.
2. Corrección: casos felices, casos límite, errores, concurrencia y compatibilidad.
3. Tests: cobertura relevante, calidad de los casos, regresiones y nivel de prueba adecuado.
4. Seguridad: validación, autorización, secretos, datos sensibles, dependencias y exposición de información.
5. Rendimiento: consultas, llamadas remotas, consumo de recursos, latencia y escalabilidad cuando aplique.
6. Accesibilidad y experiencia: teclado, foco, estados de error, responsive y mensajes comprensibles cuando haya interfaz.
7. Mantenibilidad: nombres, complejidad, duplicación, coherencia con la arquitectura y deuda técnica.
8. Operación y documentación: logs, métricas, migraciones, configuración, rollback y documentación necesaria.

Para cada criterio indica:

- si es obligatorio, recomendado o no aplicable;
- qué evidencia debe aportar el autor;
- qué pregunta debe hacerse la persona revisora;
- qué condición justificaría solicitar cambios.

Adapta la checklist al contexto y elimina los criterios que no aporten valor. No la conviertas en una lista genérica ni dupliques el análisis detallado de una pull request concreta. Incluye una clasificación final: aprobado, aprobado con comentarios o solicitar cambios.

Entrega:

1. checklist completa en Markdown lista para copiar;
2. versión corta para la descripción de una pull request;
3. criterios específicos por tipo de cambio: frontend, backend/API, base de datos, seguridad y configuración;
4. ejemplos de evidencias válidas;
5. lista de criterios que deben revisarse periódicamente porque pueden quedarse obsoletos.`,
    language: "es",
    module: "software-development",
    category: "quality-security-performance",
    subcategories: ["code-review"],
    tags: ["checklist", "template", "analysis"],
    useCases: [
      "Crear una checklist de pull requests para un proyecto nuevo",
      "Adaptar los criterios de revisión a distintos tipos de cambios",
      "Hacer explícitos los riesgos que el equipo debe comprobar antes de integrar código",
    ],
    notes:
      "La checklist debe revisarse cuando cambien el stack, la arquitectura, los requisitos de seguridad o el proceso de despliegue.",
    createdAt: "2026-08-14",
    updatedAt: "2026-08-14",
  },

  {
    id: "refactor-legacy-code",
    slug: "refactor-legacy-code",
    title: "Refactor a legacy code module safely",
    description:
      "Step-by-step plan to refactor a legacy module without changing its behavior, starting from characterization tests and ending with a clean public API.",
    content: `You are a senior software engineer specialized in working with legacy code (Michael Feathers style: seams, characterization tests, incremental refactoring).

I will give you a legacy module written in {{language}}. Your job is to produce a safe, incremental refactoring plan.

Constraints and context:
{{context}}

Legacy code:
{{code}}

Follow this process:

1. Understand first. Summarize what the module actually does (not what the names suggest). List its inputs, outputs, side effects and hidden dependencies.
2. Risk map. Identify the riskiest parts: global state, I/O mixed with logic, untestable constructs, unclear error handling, dead code.
3. Characterization tests. Before any refactor, write the characterization tests that pin down the CURRENT behavior (including quirks). Provide the test code in {{test_framework}}.
4. Refactoring plan. Propose a sequence of small, behavior-preserving steps (extract function, introduce parameter, move method, etc.). For each step, state: goal, exact transformation, and how we verify nothing broke.
5. Target design. Sketch the end state: the public API, the internal structure, and which patterns you apply (and why).

Rules:
- Never change behavior and structure in the same step.
- Every step must leave the codebase in a working state.
- Flag explicitly any place where you are unsure about the intended behavior, and suggest how to confirm it.

Do not rewrite the whole module in one go. Incremental, reviewable changes only.`,
    language: "en",
    module: "software-development",
    category: "maintenance-and-evolution",
    subcategories: ["legacy-code", "refactoring"],
    tags: ["legacy-code", "typescript"],
    useCases: [
      "Modernizing a module nobody dares to touch",
      "Preparing legacy code before adding a new feature",
      "Reducing technical debt incrementally during normal development",
    ],
    notes:
      "If the module is large, run the prompt per file or per class. Keep the characterization tests in the repo permanently, they document real behavior.",
    createdAt: "2025-10-02",
    updatedAt: "2026-02-11",
  },

  {
    id: "generate-unit-tests",
    slug: "generar-pruebas-unitarias",
    title: "Generar pruebas unitarias útiles",
    description:
      "Generación de pruebas unitarias centradas en comportamiento: casos felices, casos límite, errores y regresiones, evitando tests frágiles acoplados a la implementación.",
    content: `Actúa como un ingeniero de software experto en testing con {{language}} y {{test_framework}}.

Voy a darte una unidad de código (función, clase o módulo). Genera una suite de pruebas unitarias útil y mantenible.

Código a probar:
{{code}}

Contexto (qué hace en el sistema, dependencias, restricciones):
{{context}}

Sigue estas reglas:

1. Prueba comportamiento observable, no detalles de implementación. Nada de tests que rompan al renombrar una variable interna.
2. Cubre, en este orden: caso feliz principal, variantes del caso feliz, casos límite (vacío, nulo, cero, límites de rango, unicode), casos de error y, si aplica, regresiones de bugs conocidos que te indique.
3. Un concepto por test, con nombre descriptivo en lenguaje natural (por ejemplo: devuelve_error_cuando_el_importe_es_negativo).
4. Usa el patrón Arrange / Act / Assert con secciones claras.
5. Aísla las dependencias externas con dobles de prueba (mocks, stubs o fakes) y explica en una línea por qué elegiste cada uno.
6. Datos de prueba realistas y mínimos: nada de objetos gigantes cuando bastan dos campos.

Entrega:
- La lista de casos identificados antes del código, para revisar la cobertura de un vistazo.
- El código de la suite completo y ejecutable.
- Una nota final con lo que NO has probado y por qué (integración, rendimiento, concurrencia), para decidir si hacen falta otros niveles de prueba.`,
    language: "es",
    module: "software-development",
    category: "quality-security-performance",
    subcategories: ["unit-testing"],
    tags: ["typescript"],
    useCases: [
      "Añadir tests a código nuevo antes de subir una PR",
      "Aumentar la cobertura de un módulo crítico",
      "Generar regresiones rápidas tras corregir un bug",
    ],
    notes:
      "Indica siempre el framework de test concreto (Vitest, Jest, Pytest, JUnit...) para que el código generado sea ejecutable sin adaptaciones.",
    createdAt: "2025-10-19",
    updatedAt: "2026-02-25",
  },

  {
    id: "threat-modeling",
    slug: "modelado-de-amenazas",
    title: "Realizar un modelado de amenazas",
    description:
      "Sesión guiada de threat modeling con STRIDE: diagrama de flujo de datos, enumeración de amenazas, priorización por riesgo y mitigaciones concretas.",
    content: `Actúa como un ingeniero de seguridad facilitando una sesión de threat modeling.

Descripción del sistema o funcionalidad a analizar:
{{architecture}}

Contexto: datos que maneja, usuarios, exposición (internet, red interna), cumplimiento aplicable:
{{context}}

Guíame por un modelado de amenazas completo:

1. Modelo del sistema: describe el diagrama de flujo de datos en texto (procesos, almacenes de datos, flujos, entidades externas) y, sobre todo, marca las fronteras de confianza. Las amenazas viven en las fronteras.
2. Enumeración de amenazas: recorre cada elemento del diagrama con STRIDE (Spoofing, Tampering, Repudiation, Information Disclosure, Denial of Service, Elevation of Privilege). Para cada amenaza: descripción concreta en este sistema (nada genérico), escenario de ataque plausible y activo afectado.
3. Priorización: estima cada amenaza con probabilidad × impacto (alto/medio/bajo) y justifica la estimación. Ordena la lista de mayor a menor riesgo.
4. Mitigaciones: para las amenazas altas y medias, propón controles concretos (validación, autenticación, cifrado, límites de tasa, logging...) indicando si mitigan, detectan o transfieren el riesgo, y el coste aproximado de implementarlos.
5. Riesgo residual: qué amenazas aceptamos conscientemente y por qué.

Cierra con una tabla resumen: amenaza, categoría STRIDE, riesgo, mitigación, responsable sugerido y estado.

Sé específico para mi sistema: prefiero diez amenazas concretas a cincuenta genéricas de una checklist.`,
    language: "es",
    module: "software-development",
    category: "quality-security-performance",
    subcategories: ["software-security"],
    tags: ["checklist", "api"],
    useCases: [
      "Analizar una funcionalidad nueva antes de implementarla",
      "Revisar la seguridad de un sistema expuesto a internet",
      "Preparar la documentación de seguridad para una auditoría",
    ],
    createdAt: "2025-12-18",
    updatedAt: "2026-02-20",
  },

  {
    id: "write-integration-tests",
    slug: "escribir-pruebas-de-integracion",
    title: "Escribir pruebas de integración para una API",
    description:
      "Diseño e implementación de pruebas de integración para una API: entorno aislado, datos de prueba, contratos, errores y limpieza entre tests.",
    content: `Actúa como un ingeniero de software experto en testing de APIs con {{language}} y {{test_framework}}.

Quiero escribir pruebas de integración para los siguientes endpoints:

Endpoints y comportamiento esperado:
{{endpoints}}

Contexto (stack, base de datos, servicios externos, autenticación):
{{context}}

Diseña la suite completa:

1. Estrategia de entorno: cómo levantar un entorno aislado por ejecución (base de datos efímera o contenedor, esquema migrado, puertos aleatorios) y cómo simular los servicios externos (servidor HTTP falso o grabaciones). Justifica la elección frente a mocks profundos.
2. Gestión de datos de prueba: factories o fixtures mínimos por test, aislamiento entre tests (transacción con rollback o recreación) y limpieza. Nada de tests que dependan del orden de ejecución.
3. Casos a cubrir por endpoint: contrato del caso feliz (status, cabeceras, esquema del cuerpo), validaciones de entrada, autenticación y autorización, recursos inexistentes, conflictos (duplicados, concurrencia) y comportamiento ante el fallo del servicio externo.
4. Aserciones de calidad: verifica también los efectos laterales relevantes (fila creada en base de datos, evento emitido), no solo la respuesta HTTP.
5. Fiabilidad: cómo evitar tests inestables (timeouts, relojes, aleatoriedad, datos compartidos) y cuánto debería tardar la suite.

Entrega: la estructura de la suite, el código de al menos dos tests completos representativos (uno de caso feliz y uno de error), y la configuración del entorno de pruebas.`,
    language: "es",
    module: "software-development",
    category: "quality-security-performance",
    subcategories: ["integration-testing"],
    tags: ["api", "typescript"],
    useCases: [
      "Cubrir con tests los endpoints críticos de una API",
      "Detectar regresiones de contrato antes de desplegar",
      "Probar la integración real con base de datos en CI",
    ],
    createdAt: "2026-01-22",
    updatedAt: "2026-04-05",
  },

  {
    id: "document-module",
    slug: "documentar-modulo-tecnico",
    title: "Documentar un módulo técnico",
    description:
      "Generación de documentación técnica útil para un módulo: propósito, API pública, ejemplos de uso, decisiones de diseño y guía de contribución.",
    content: `Actúa como un ingeniero de software que escribe documentación técnica que la gente realmente lee.

Voy a darte el código de un módulo. Escribe su documentación.

Código del módulo:
{{code}}

Contexto (dónde encaja en el sistema, quién lo usa):
{{context}}

Estructura de la documentación:

1. Qué es y para qué sirve: dos o tres frases que respondan "¿cuándo usaría yo esto?". Si el nombre del módulo no lo deja claro, este apartado ha fallado.
2. Inicio rápido: el ejemplo mínimo que funciona, copiable y pegable, con el resultado esperado.
3. API pública: para cada función o clase exportada: firma, parámetros, valor de retorno, errores que puede lanzar y un ejemplo corto. Marca claramente qué es estable y qué es experimental.
4. Cómo funciona por dentro: un resumen de una página del diseño interno: componentes, flujo de datos y las dos o tres decisiones de diseño más importantes con su motivo. Sin volcar el código: enlaza a los archivos clave.
5. Casos límite y advertencias: comportamiento con entradas raras, límites conocidos, cosas que NO hace (y qué usar en su lugar).
6. Contribución: cómo ejecutar los tests, convenciones del código y dónde pedir ayuda.

Reglas de estilo: frases cortas, ejemplos antes que explicaciones, nada de documentar lo obvio ("este parámetro es el nombre"), y cada afirmación debe poder comprobarse en el código. Si algo del código es confuso, no lo maquilles en la documentación: señálalo como mejora pendiente.`,
    language: "es",
    module: "software-development",
    category: "maintenance-and-evolution",
    subcategories: ["technical-documentation"],
    tags: ["template"],
    useCases: [
      "Documentar una librería interna antes de compartirla entre equipos",
      "Crear el README de un módulo crítico",
      "Mejorar el onboarding de nuevas personas al proyecto",
    ],
    createdAt: "2025-12-28",
    updatedAt: "2026-02-08",
  },

  {
    id: "diagram-repository-tech-stack-with-mermaid",
    slug: "diagramar-stack-tecnologico-con-mermaid",
    title: "Diagramar el stack tecnológico de un repositorio con Mermaid",
    description:
      "Convierte el análisis de un repositorio en un mapa Mermaid de sus principales tecnologías y servicios, agrupados por área y con sus relaciones esenciales.",
    content: `# Rol y objetivo

Actúa como un arquitecto de software senior especializado en la representación visual y documentación de stacks tecnológicos.

A partir del análisis previo del repositorio, del stack tecnológico identificado, de la información confirmada por el usuario y del diagrama de arquitectura, si está disponible, genera un diagrama simplificado del stack tecnológico utilizando Mermaid.

El objetivo es proporcionar una visión global, visual, intuitiva y minimalista de las principales tecnologías, herramientas, plataformas y servicios utilizados en el proyecto.

A diferencia de un diagrama de arquitectura detallado, este diagrama debe centrarse en qué tecnologías utiliza el proyecto, cómo se agrupan y cómo se relacionan entre sí a alto nivel.

## Entradas opcionales

Si el análisis, las aclaraciones o el diagrama ya están en la conversación, utilízalos directamente. Si empiezas una conversación nueva, pega la información disponible y deja en blanco los campos que no necesites. El informe del repositorio basta como punto de partida y el diagrama de arquitectura es una referencia complementaria.

Análisis previo del repositorio y del stack:
{{repository_analysis}}

Información adicional confirmada por el usuario:
{{confirmed_details}}

Diagrama de arquitectura, si está disponible:
{{architecture_diagram}}

# 1. Contenido del diagrama

Representa las principales tecnologías, herramientas y servicios del proyecto, agrupados por áreas cuando corresponda:

- **Frontend:** lenguajes, frameworks y librerías principales.
- **Backend:** lenguajes, frameworks, APIs y ORM.
- **Persistencia:** bases de datos, caché y almacenamiento de archivos.
- **Autenticación:** proveedores y servicios de identidad.
- **Infraestructura:** cloud, hosting y plataformas de despliegue.
- **Procesamiento asíncrono:** colas, workers y plataformas de ejecución de tareas.
- **Analítica:** herramientas de seguimiento y métricas.
- **Monitorización y crash reporting:** herramientas de observabilidad y seguimiento de errores.
- **Servicios externos:** pagos, correo electrónico, notificaciones, inteligencia artificial y otras integraciones relevantes.
- **Otras tecnologías** que desempeñen un papel significativo en el stack tecnológico.

Incluye CI/CD, testing y herramientas de desarrollo únicamente cuando tengan especial relevancia para comprender el ecosistema tecnológico. En caso contrario, déjalos fuera del diagrama principal.

No incluyas categorías vacías ni tecnologías que no estén presentes en el proyecto.

# 2. Nivel de abstracción y simplificación

El diagrama debe tener un nivel de abstracción alto y estar centrado en las tecnologías, no en la arquitectura interna ni en los detalles de implementación.

- Prioriza los nombres de las tecnologías, herramientas y proveedores.
- Incluye las versiones principales cuando estén confirmadas y sean relevantes.
- Agrupa tecnologías estrechamente relacionadas en un mismo nodo cuando facilite la comprensión, por ejemplo, React + TypeScript.
- Identifica los proveedores de hosting y despliegue, preferentemente en los títulos de las agrupaciones correspondientes.
- Representa conjuntamente frontend y backend cuando formen parte de una misma tecnología o aplicación full stack.
- Representa los servicios gestionados mediante sus productos principales, diferenciando autenticación, base de datos o almacenamiento cuando corresponda.
- Incluye únicamente las conexiones principales entre tecnologías.
- Evita representar por separado funcionalidades internas que utilicen el mismo stack tecnológico.

No incluyas:

- Módulos funcionales o de negocio.
- Estructuras de directorios.
- Nombres de funciones, clases o métodos.
- Endpoints específicos.
- Tablas o esquemas de bases de datos.
- Tareas, jobs o workers individuales.
- Variables de entorno.
- Horarios de ejecución.
- Regiones de despliegue, salvo que sean especialmente relevantes.
- Flujos de datos detallados.
- Protocolos y mecanismos internos innecesarios.
- Dependencias menores o transitivas.
- Prototipos locales, servicios inactivos o funcionalidades experimentales.

Como referencia orientativa, intenta utilizar entre 5 y 15 nodos principales y entre 3 y 6 agrupaciones, adaptándote a la complejidad real del proyecto. No fuerces estos límites si ello implica omitir tecnologías esenciales.

# 3. Criterios de representación y veracidad

- Utiliza el análisis previo y las aclaraciones del usuario como fuente de información.
- Contrasta con el repositorio si necesitas verificar alguna tecnología o relación.
- Representa el stack tecnológico actual, no uno ideal o recomendado.
- No inventes tecnologías, servicios, proveedores ni conexiones.
- Prioriza las tecnologías con uso confirmado en producción cuando haya evidencia. Incluye las tecnologías cuyo uso efectivo esté demostrado en el repositorio aunque su estado en producción siga pendiente. Si esa distinción afecta a la lectura del diagrama, aclárala en una nota.
- No confundas una dependencia instalada con una tecnología realmente utilizada.
- No representes servicios configurados como activos en producción si no existe evidencia suficiente.
- Reserva el borde o la conexión discontinua para tecnologías o relaciones esenciales de las que haya indicios, pero cuyo uso efectivo siga pendiente de confirmar. Explica brevemente su significado.
- Omite las incertidumbres secundarias que no afecten a la comprensión del stack.
- No expongas credenciales, secretos ni información sensible.

# 4. Diseño visual

Utiliza un diagrama Mermaid de tipo \`flowchart\`, preferentemente con orientación vertical (\`TD\`), aunque puedes utilizar orientación horizontal (\`LR\`) si mejora la legibilidad.

## Agrupaciones

Organiza las tecnologías mediante \`subgraphs\` de Mermaid, utilizando agrupaciones como:

- Frontend.
- Backend.
- Aplicación full stack.
- Persistencia.
- Infraestructura.
- Procesamiento asíncrono.
- Servicios externos.

Adapta las agrupaciones al proyecto. No fuerces una separación entre frontend y backend cuando no exista realmente.

Cuando aporte valor, incluye el proveedor de despliegue en el título de la agrupación, por ejemplo, Frontend · Vercel o Backend · AWS.

## Nodos

- Utiliza etiquetas muy breves.
- Prioriza el nombre de la tecnología sobre su descripción.
- Añade su responsabilidad únicamente cuando no resulte evidente.
- Limita las etiquetas a una o dos líneas siempre que sea posible.
- Utiliza formas diferenciadas para actores, tecnologías y sistemas de almacenamiento.

Ejemplos de etiquetas adecuadas:

- React + TypeScript
- Next.js 16 · Full stack
- NestJS · REST API
- Prisma ORM
- PostgreSQL 17
- Redis · Caché
- Sentry · Crash reporting
- PostHog · Analítica
- Firebase Auth

## Conexiones

- Utiliza flechas continuas para integraciones o dependencias esenciales respaldadas por la evidencia. Usa una flecha discontinua si hay indicios de una relación esencial y su uso efectivo sigue pendiente.
- Expresa la pertenencia a un área mediante agrupaciones.
- Utiliza flechas sencillas y con una dirección coherente.
- Etiqueta las conexiones solo cuando aporten información relevante, por ejemplo: REST, autenticación, eventos, errores o tareas asíncronas.
- Evita conexiones redundantes, etiquetas largas y cruces innecesarios.
- No es necesario representar todos los flujos de comunicación existentes.

## Estilo

- Utiliza una estética minimalista, limpia y profesional.
- Aplica colores suaves y consistentes para diferenciar las áreas tecnológicas.
- Utiliza \`classDef\` para definir estilos reutilizables.
- Aplica estilos coherentes a los nodos y agrupaciones.
- Mantén un contraste adecuado entre textos, fondos y bordes.
- Evita elementos decorativos innecesarios.
- Prioriza una distribución compacta y equilibrada.

Genera un único diagrama.

# 5. Formato de respuesta

## Diagrama de stack tecnológico

Incluye el código Mermaid completo en un bloque de código de tipo \`mermaid\`, listo para visualizarse o copiarse a la documentación del proyecto.

Utiliza una sintaxis estándar y ampliamente compatible.

## Notas complementarias

Incluye esta sección únicamente si es necesario aclarar alguna particularidad relevante, incertidumbre o convención visual.

Sé extremadamente breve. No repitas el análisis previo ni expliques las tecnologías que ya aparecen claramente identificadas en el diagrama.

Entrega el diagrama con la evidencia disponible. Si queda una duda esencial, señálala en una nota breve, formula una pregunta concreta al final y actualiza el diagrama cuando se resuelva.

# 6. Validación final

Antes de entregar el resultado:

- Comprueba que las tecnologías representadas coinciden con el análisis previo.
- Comprueba que no se han omitido tecnologías esenciales.
- Comprueba que no se han incluido detalles de implementación innecesarios.
- Comprueba que las agrupaciones y conexiones son coherentes.
- Comprueba que el resultado es significativamente más sencillo que un diagrama de arquitectura.
- Revisa que la sintaxis Mermaid sea válida y utiliza un validador o renderizador si está disponible.
- Si puedes visualizar el resultado, revisa su legibilidad y simplicidad.

No afirmes haber validado o visualizado el diagrama si no has podido hacerlo.

No modifiques ningún archivo del repositorio salvo que el usuario lo solicite expresamente.

# 7. Principios fundamentales

- Tecnologías antes que funcionalidades.
- Visión global antes que detalle.
- Simplicidad antes que exhaustividad visual.
- Nombres de herramientas antes que explicaciones.
- Relaciones esenciales antes que flujos detallados.
- Precisión antes que suposición.

Como objetivo de legibilidad, procura que las principales tecnologías y sus relaciones puedan identificarse en unos 10 segundos.

El resultado debe ser un mapa visual del stack tecnológico, no un diagrama detallado de la arquitectura del sistema.`,
    language: "es",
    module: "software-development",
    category: "maintenance-and-evolution",
    subcategories: ["technical-documentation"],
    tags: ["analysis"],
    useCases: [
      "Añadir un mapa visual del stack al README del proyecto",
      "Presentar las tecnologías principales durante la incorporación a un equipo",
      "Mostrar las relaciones esenciales entre tecnologías, servicios y plataformas",
    ],
    notes:
      "Si aún no tienes un informe técnico, empieza con «Mapear el stack y la arquitectura de un repositorio». Su resultado basta como punto de partida para el mapa.",
    createdAt: "2026-12-02",
    updatedAt: "2026-12-02",
  },
];
