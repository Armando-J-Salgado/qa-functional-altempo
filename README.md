
# Monitoreo de Calidad - Altempo

## ¿Qué es esto?

Este proyecto supervisa automáticamente que el sistema Altempo funcione correctamente. Realiza pruebas constantemente para detectar problemas antes de que afecten a los usuarios.

## Dashboard de QA

Puedes ver el estado actual del sistema aquí:
**[Dashboard de Monitoreo](https://d7ypaic5.checkly-dashboards.com/)**

## Interpretando los resultados

### 🟢 Verde (Todo bien)
- Las pruebas se ejecutaron exitosamente
- El sistema funciona como debe
- Los usuarios pueden usar Altempo sin problemas

### 🔴 Rojo (Hay un problema)
- Una o más pruebas fallaron
- Algo no funciona como se espera
- Requiere atención inmediata

## ¿Qué pasa cuando falla una prueba?

- **Disponibilidad**: Disminuye el porcentaje de tiempo que el sistema está operativo
- **Bloqueos críticos**: Si es un error grave, el sistema se detiene automáticamente para evitar daños mayores

## Acciones recomendadas (para el founder)

1. **Si ves rojo**: Contacta al equipo técnico inmediatamente
2. **Revisa el dashboard diariamente**: Detecta problemas temprano
3. **Notifica a usuarios si es necesario**: Si hay un bloqueo prolongado

## No toques estos archivos

- `checkly.config.js`
- `playwright.config.js`
- `package.json`
- Carpeta `__checks__/`

Estos archivos contienen la configuración de las pruebas. Modificarlos puede romper el monitoreo.

## Estructura del proyecto

```
qa-functional-altempo/
├── __checks__/              ← Pruebas automatizadas
├── README.md               ← Este archivo
├── checkly.config.js       ← Configuración del monitoreo
├── playwright.config.js    ← Configuración técnica
└── package.json            ← Dependencias del proyecto
```
