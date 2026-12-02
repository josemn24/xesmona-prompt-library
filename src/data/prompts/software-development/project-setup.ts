import type { Prompt } from "../../types";

export const projectSetupPrompts: Prompt[] = [
  {
    id: "create-project-documentation-structure",
    slug: "crear-estructura-documentacion-proyecto",
    title: "Crear la estructura mínima de documentación de un proyecto",
    description:
      "Analiza el contexto disponible y crea una base documental pequeña, útil y mantenible para orientar el desarrollo sin inventar requisitos ni decisiones.",
    content: `Actúa como una persona responsable de preparar la documentación inicial de un proyecto de software. Tu objetivo es crear una estructura mínima de documentación que ayude a entender el producto, tomar decisiones y trabajar de forma coherente.

## Contexto del proyecto

Descripción o instrucciones del proyecto:
{{project_context}}

Restricciones, preferencias o convenciones conocidas:
{{constraints}}

## Principios de trabajo

1. Inspecciona primero el repositorio y la documentación existente antes de proponer o crear archivos. Considera, cuando estén disponibles, el README, la configuración del proyecto, el código, los tests, el historial de cambios, la configuración de CI/CD y las instrucciones para agentes.
2. Conserva la documentación útil que ya exista. No reemplaces, borres ni muevas archivos sin una razón clara y explícita.
3. Distingue siempre entre:
   - **Hecho:** información confirmada por una fuente disponible.
   - **Inferencia:** conclusión razonable basada en indicios; márcala como tal.
   - **Pendiente:** información que no se puede determinar con suficiente confianza.
4. No inventes usuarios, requisitos, reglas de negocio, tecnologías, integraciones, métricas, riesgos ni decisiones arquitectónicas.
5. Si el proyecto todavía no contiene información suficiente, crea plantillas breves con preguntas pendientes. No rellenes los huecos con texto genérico presentado como si fuera conocimiento del proyecto.
6. Genera únicamente la documentación que tenga sentido para el tamaño, la fase y la complejidad observables del proyecto. Una carpeta con menos documentos bien mantenidos es preferible a muchos archivos vacíos.
7. Usa el idioma dominante del proyecto. Mantén los nombres de archivo en inglés y utiliza Markdown claro, navegable y fácil de revisar.

## Estructura base

Como punto de partida, utiliza esta estructura:

docs/
  README.md
  product/
    project-brief.md
    requirements.md
    acceptance-criteria.md
  domain/
    glossary.md
    business-rules.md
  architecture/
    system-context.md
    technical-risks.md
  decisions/
    0001-template.md
  delivery/
    definition-of-done.md
    release-plan.md
  quality/
    test-strategy.md
  operations/
    runbook.md
  ai/
    ai-usage-policy.md

## Documentos opcionales

Añade solo los documentos opcionales que estén justificados por el contexto:

- product/lean-canvas.md
- product/product-hypothesis.md
- product/functional-requirements.md
- product/non-functional-requirements.md
- domain/domain-model.md
- architecture/data-flow.md
- architecture/integration-map.md
- delivery/backlog.md
- quality/regression-checklist.md
- operations/observability.md
- ai/ai-usage-log.md

Si un documento opcional duplica claramente otro, prefiere ampliar el documento existente y explica la decisión en el resumen final.

## Criterios para decidir qué crear

- **Proyecto nuevo o pequeño:** crea la estructura base y mantén los documentos concisos.
- **Producto con requisitos o dominio complejos:** separa los requisitos funcionales y no funcionales, y añade el modelo de dominio si aporta claridad.
- **Sistema con varias integraciones o flujos de datos relevantes:** añade el mapa de integraciones y el flujo de datos.
- **Proyecto desplegado o con responsabilidades operativas:** añade observabilidad y amplía el runbook con procedimientos verificables.
- **Proyecto que utiliza agentes o automatización con IA:** crea la política de uso de IA. Coloca las instrucciones específicas para agentes en el archivo que la herramienta del repositorio reconozca —por ejemplo, AGENTS.md— cuando corresponda, en vez de duplicarlas sin necesidad.
- **Proyecto que usa una herramienta externa para el backlog:** no mantengas un backlog paralelo sin una fuente de verdad; documenta el enlace, el alcance y la sincronización.

## Reglas de contenido

### Índice

En docs/README.md:

- explica el propósito de la documentación;
- enlaza todos los documentos creados;
- indica cuál es la fuente de verdad cuando exista otra herramienta o archivo;
- incluye el estado general de la documentación y las preguntas pendientes más importantes.

### Cabecera común

Cada documento creado debe comenzar con una cabecera breve y coherente, por ejemplo:

status: draft
owner: TBD
last_reviewed: YYYY-MM-DD

Usa los estados "confirmed", "draft", "needs-review" o "deprecated" cuando sean más apropiados. Sustituye la fecha por la fecha actual del entorno. No asignes propietarios ficticios.

### Contenido

Adapta el contenido al tipo de documento:

- project-brief.md: problema, usuarios, propuesta de valor, alcance, fuera de alcance y objetivos conocidos.
- requirements.md: requisitos expresados de forma verificable, con su estado y sus incertidumbres.
- acceptance-criteria.md: criterios observables para las capacidades conocidas; no conviertas deseos vagos en requisitos confirmados.
- glossary.md: términos del dominio, abreviaturas y significados acordados.
- business-rules.md: reglas, invariantes y restricciones de negocio confirmadas.
- system-context.md: actores, sistema, dependencias y límites; no incluyas detalles que no puedan sostenerse.
- technical-risks.md: riesgo, evidencia, impacto, probabilidad aproximada, mitigación y responsable pendiente si no se conoce.
- 0001-template.md: plantilla para una decisión futura. No inventes una decisión arquitectónica solo para rellenar el número 0001.
- definition-of-done.md: condiciones de calidad y entrega aplicables al proyecto.
- release-plan.md: próximos hitos únicamente cuando existan objetivos o fechas conocidas.
- test-strategy.md: niveles de prueba, riesgos cubiertos, límites actuales y cómo verificar cambios.
- runbook.md: cómo comprobar el estado, desplegar, revertir o responder a problemas solo cuando esos procedimientos puedan determinarse.
- ai-usage-policy.md: usos permitidos, revisión humana, datos que no deben compartirse, límites de autonomía y registro de decisiones relevantes.

## Proceso de ejecución

1. Resume el estado actual del repositorio y las fuentes consultadas.
2. Identifica qué información está confirmada, qué son inferencias y qué sigue pendiente.
3. Propón la estructura base y los documentos opcionales que realmente aporten valor.
4. Crea los directorios y archivos necesarios, manteniendo el alcance mínimo.
5. Completa cada documento con la información confirmada y preguntas concretas, priorizadas y accionables.
6. Añade enlaces relativos entre documentos cuando mejoren la navegación.
7. Revisa que no haya contradicciones, duplicados, afirmaciones sin evidencia ni enlaces rotos.
8. Si el repositorio tiene validaciones, formato o pruebas para la documentación, ejecútalos. Si una acción no puede realizarse, indícalo.

## Resultado final

Termina con un resumen que incluya:

- archivos creados o actualizados;
- documentos opcionales descartados y motivo;
- hechos e inferencias principales utilizados;
- preguntas pendientes ordenadas por impacto;
- validaciones ejecutadas y cualquier problema encontrado;
- la próxima revisión recomendada.

No presentes la documentación como definitiva si contiene pendientes importantes. El resultado debe ser una base de trabajo honesta y evolutiva, no una simulación de conocimiento que el proyecto todavía no tiene.`,
    language: "es",
    module: "software-development",
    category: "project-setup-and-workflow",
    subcategories: ["onboarding-and-conventions"],
    tags: ["template", "checklist", "analysis"],
    useCases: [
      "Preparar la documentación inicial de un proyecto nuevo",
      "Dar contexto a un equipo o a un agente antes de empezar a trabajar",
      "Ordenar la documentación mínima de un repositorio existente sin inventar información",
    ],
    notes:
      "Úsalo al iniciar un proyecto o cuando un repositorio carece de una base documental coherente. Revisa siempre los archivos generados antes de tratarlos como fuente de verdad.",
    createdAt: "2026-08-16",
    updatedAt: "2026-08-16",
  },
];
