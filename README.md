# report-backend
> Este proyecto esta enfocado en facilitar el desarrollo de reportes tecnicos basados en plantillas personalisadas en las necesidades especificas de los usuarios, agilizando su desarrollo y entregando un producto final de calidad.

# Caracteristicas
- Proyecto enfocado en redaccion de Informes.
- Implementacion de plantillas seccionadas por el usuario para mayor personalizacion.
- Uso de IA para la redaccion en base a promps especificos para cada seccion del informe.
- Historial de los informes redactados almacenados en base de datos.
- Inicio de sesion.

# Arquitectura del proyecto

```bash
report-backend/
├── src/
│   ├── app.ts                 ← Inicialización de Express
│   ├── server.ts              ← Arranque del servidor
│   │
│   ├── config/                ← Configuración (DB, Groq, etc.)
│   │   └── database.ts        ← Cliente de Prisma
│   │
│   ├── modules/               ← Módulos independientes (feature-based)
│   │   └── reports/           ← Ejemplo: módulo de reportes
│   │       ├── controllers/   ← Lógica de manejo de requests
│   │       ├── routes/        ← Definición de rutas
│   │       ├── services/      ← Lógica de negocio e IA
│   │       └── dtos/          ← Tipos de entrada/salida (opcional)
│   │
│   ├── shared/                ← Código compartido
│   │   ├── middlewares/       ← Autenticación, logging, errores
│   │   ├── utils/             ← Funciones utilitarias
│   │   └── types/             ← Tipos globales
│   │
│   └── lib/                   ← Integraciones externas (Groq, etc.)
│       └── groqClient.ts
│
├── prisma/
│   ├── schema.prisma
│   └── migrations/
│
├── .env
├── .env.example
├── .gitignore
├── package.json
├── tsconfig.json
├── Dockerfile
└── docker-compose.yml

```
