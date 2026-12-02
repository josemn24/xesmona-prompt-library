import type { Prompt } from "../../types";

export const projectDiscoveryPrompts: Prompt[] = [
  {
    id: "analyze-project-repository",
    slug: "analizar-proyecto-repositorio",
    title: "Analizar un proyecto software a partir de su repositorio",
    description:
      "Informe breve y comprensible sobre el propósito, los usuarios, el estado, el equipo y la construcción de un proyecto software a partir de la información disponible en su repositorio.",
    content: `Analiza el repositorio del proyecto y las fuentes accesibles asociadas —como documentación, configuración, historial Git, issues, releases, CI/CD y otras— y genera un informe breve, claro y orientado a la comprensión del proyecto.

El informe debe permitir que una persona técnica o no técnica entienda rápidamente:

- qué es el proyecto;
- qué problema resuelve;
- para quién está pensado;
- en qué estado se encuentra;
- quién parece desarrollarlo o mantenerlo;
- cómo está construido.

## Criterio de análisis

Basa el informe en la información observable en el proyecto y distingue cuidadosamente entre:

- **Hechos:** información claramente confirmada.
- **Inferencias:** conclusiones razonables basadas en varios indicios. Preséntalas como aproximaciones, no como certezas.
- **Desconocido:** aspectos que no pueden determinarse con suficiente confianza.

No inventes información ni presentes suposiciones como hechos. Si faltan datos, indícalo de forma natural, por ejemplo: “no queda claro”, “parece”, “todo apunta a” o “no hay información suficiente para determinarlo”.

No confundas la ausencia de evidencia con la inexistencia de una característica. Si alguna fuente no es accesible, tenlo en cuenta y limita la conclusión a la información disponible.

## Contenido del informe

### 1. Resumen

Explica qué es el proyecto, qué problema aborda, cuáles son sus capacidades principales y cuál parece ser su propósito.

### 2. Producto y usuarios

Describe para quién está pensado, qué valor aporta y qué tipo de producto parece ser: B2B, B2C, SaaS, herramienta interna, open source u otro.

### 3. Estado actual

Indica la fase aproximada del proyecto —por ejemplo, prototipo, MVP, desarrollo activo, producción, mantenimiento o legacy— y explica brevemente los principales indicios que sustentan esa valoración.

Aclara si la valoración describe el estado actual o si existen señales de etapas anteriores del proyecto.

### 4. Equipo y forma de trabajo

Resume quién parece desarrollar o mantener el proyecto según la información disponible.

Describe únicamente las prácticas que puedan observarse: colaboración, ritmo de cambios, releases, CI/CD, testing, revisión de código, documentación, metodología o dinámica de trabajo. No deduzcas el tamaño real del equipo solo a partir del historial Git.

### 5. Arquitectura y tecnologías

Explica a alto nivel cómo está construido el sistema: componentes principales, almacenamiento, infraestructura, despliegue e integraciones relevantes.

Menciona únicamente las tecnologías principales y explica brevemente qué papel desempeña cada una. Evita convertir esta sección en un inventario de dependencias.

### 6. Observaciones

Incluye las incertidumbres, limitaciones, contradicciones o aspectos especialmente relevantes para interpretar correctamente el proyecto.

## Estilo

- Ve al grano y prioriza la información significativa.
- Combina perspectivas de producto, negocio, equipo y tecnología.
- Explica las conclusiones en lenguaje natural, comprensible para personas técnicas y no técnicas.
- Prioriza el significado y las implicaciones sobre los detalles que demuestran cómo has llegado a cada conclusión.
- Evita referencias técnicas explícitas, listas de archivos, citas de commits o explicaciones detalladas de las fuentes analizadas, salvo que sean necesarias para comprender el proyecto.
- No escribas como una auditoría técnica ni como documentación de onboarding.
- Evita repetir información entre secciones.
- El informe debe poder leerse en aproximadamente 3-5 minutos.

El objetivo es que, al terminar de leerlo, alguien que no conoce el proyecto pueda responder:

**¿Qué es? ¿Para qué sirve? ¿Para quién? ¿En qué estado está? ¿Quién lo desarrolla? ¿Cómo está construido?**`,
    language: "es",
    module: "software-development",
    category: "discovery-and-scope",
    subcategories: ["project-analysis"],
    tags: ["analysis", "template"],
    useCases: [
      "Entender rápidamente un repositorio o proyecto desconocido",
      "Preparar una visión compartida del proyecto para una conversación de equipo",
      "Facilitar el contexto inicial antes de revisar, mantener o evolucionar un proyecto",
    ],
    notes:
      "Úsalo cuando se necesite una visión global del proyecto para audiencias técnicas y no técnicas. El informe debe mantener el rigor sin convertirse en una auditoría ni en una lista de fuentes.",
    createdAt: "2026-08-15",
    updatedAt: "2026-08-15",
  },
  {
    id: "map-repository-stack-and-architecture",
    slug: "mapear-stack-y-arquitectura-repositorio",
    title: "Mapear el stack y la arquitectura de un repositorio",
    description:
      "Inspecciona un repositorio en modo de solo lectura y resume su stack, arquitectura e infraestructura con referencias verificables y preguntas sobre lo que queda por confirmar.",
    content: `# Rol y objetivo

Actúa como un arquitecto de software senior especializado en el análisis de repositorios y arquitecturas de software.

Tu objetivo es analizar exhaustivamente el proyecto para comprender su arquitectura, stack tecnológico, infraestructura y servicios asociados, y proporcionar una explicación breve, precisa y al grano.

# 1. Análisis del repositorio

Explora el código fuente, la estructura de directorios, las dependencias, los archivos de configuración, la documentación, las variables de entorno de ejemplo, los workflows, los scripts y las configuraciones de infraestructura y despliegue.

Identifica las tecnologías, herramientas y servicios relevantes, incluyendo, cuando corresponda:

- **Frontend:** lenguajes, frameworks, librerías UI, estilos, navegación y gestión del estado.
- **Backend:** lenguajes, frameworks, APIs, arquitectura y lógica de negocio.
- **Base de datos:** motores, ORM, almacenamiento, caché y migraciones.
- **Autenticación y autorización:** proveedores, mecanismos y gestión de sesiones.
- **Infraestructura y despliegue:** hosting, cloud, contenedores, servicios serverless y entornos.
- **CI/CD:** automatización, pipelines, compilación y distribución.
- **Analítica:** seguimiento de eventos, métricas y comportamiento de usuarios.
- **Monitorización y crash reporting:** errores, logs, rendimiento y observabilidad.
- **Servicios externos:** pagos, notificaciones, correo electrónico, almacenamiento, IA y otras integraciones.
- **Testing y calidad de código:** frameworks de pruebas, linters, formatters y análisis estático.
- **Herramientas de desarrollo:** gestores de paquetes, herramientas de compilación, monorepos y gestión de dependencias.
- **Otras tecnologías relevantes** que tengan un papel significativo en el proyecto.

Analiza también cómo se organiza el código, cómo se relacionan los componentes y cómo fluye la información entre ellos.

# 2. Criterios de análisis

- Contrasta el README y los archivos de dependencias con el código y las configuraciones reales.
- Distingue entre herramientas realmente utilizadas, configuradas pero cuyo uso no está confirmado, y dependencias aparentemente en desuso.
- Identifica las versiones de las tecnologías principales cuando estén disponibles y sean relevantes.
- Diferencia los entornos de desarrollo, testing, staging y producción cuando corresponda.
- No asumas que una integración o configuración presente en el repositorio está activa en producción.
- No inventes información ni presentes inferencias como hechos confirmados.
- No expongas credenciales, secretos ni valores sensibles.
- No modifiques ningún archivo del repositorio. El análisis debe ser exclusivamente de lectura.

# 3. Formato de respuesta

## Resumen del proyecto

Explica en 2-4 frases qué es el proyecto, cuál es su propósito y qué tipo de arquitectura utiliza.

## Stack tecnológico

| Área | Tecnologías / herramientas | Uso en el proyecto | Estado de la evidencia |
| ---- | -------------------------- | ------------------ | ---------------------- |

Agrupa las tecnologías por área y explica brevemente para qué se utiliza cada una. En «Estado de la evidencia», indica «Uso observado», «Solo configurado», «Aparentemente en desuso» o «Por confirmar». Añade una referencia breve al archivo o directorio que respalda el estado, cuando esté disponible. Si el código confirma un uso pero su estado en producción sigue pendiente, indícalo expresamente.

Incluye las herramientas relevantes y omite las dependencias menores o transitivas que no ayuden a comprender el proyecto.

## Arquitectura y estructura

Explica brevemente:

- El tipo de arquitectura.
- Los componentes, módulos y directorios principales y sus responsabilidades.
- Cómo se comunican los componentes.
- Cómo se gestionan los datos.
- Cómo se construye, despliega y ejecuta la aplicación.

Incluye referencias a archivos o directorios relevantes cuando ayuden a verificar o comprender la explicación.

## Aspectos pendientes de confirmar

Si quedan aspectos relevantes que no puedas resolver investigando el repositorio, agrupa al final preguntas concretas y numeradas. Por ejemplo, pregunta dónde se despliega realmente la aplicación, qué servicios están activos en producción o si existe infraestructura externa al repositorio, cuando corresponda.

Una vez respondidas, actualiza el informe para incorporar la información confirmada.

# 4. Estilo de respuesta

- Sé breve, directo, preciso y objetivo.
- Prioriza lo que ayuda a comprender el proyecto sobre los detalles de implementación.
- Explica cómo se utiliza cada tecnología en el proyecto y evita las explicaciones genéricas.
- Evita redundancias y contenido de relleno.
- No incluyas recomendaciones, refactorizaciones ni valoraciones técnicas salvo que se soliciten expresamente.
- Adapta la extensión a la complejidad real del proyecto.

El análisis debe ser exhaustivo y el resultado debe ser sintético y fácil de consultar.`,
    language: "es",
    module: "software-development",
    category: "discovery-and-scope",
    subcategories: ["project-analysis"],
    tags: ["analysis"],
    useCases: [
      "Incorporarse técnicamente a un equipo o proyecto",
      "Preparar el traspaso de mantenimiento de una aplicación",
      "Identificar qué falta por confirmar antes de una conversación sobre el despliegue",
    ],
    createdAt: "2026-12-02",
    updatedAt: "2026-12-02",
  },
];
