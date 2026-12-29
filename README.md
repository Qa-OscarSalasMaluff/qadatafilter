# QaDataFilter

**Herramienta de automatización para consulta, validación y filtrado de datos mediante APIs REST.**

##  Descripción

QaDataFilter es una herramienta desarrollada en **Node.js** que permite procesar archivos CSV, consultar información mediante una API REST y aplicar criterios de filtrado configurables sobre los registros obtenidos.

El objetivo del proyecto es facilitar la preparación y selección de datos de prueba, permitiendo automatizar la identificación de registros que cumplen determinadas condiciones de negocio.

El proceso utiliza un identificador (DNI) para consultar cada registro en una API y posteriormente evalúa las condiciones definidas en la configuración del proyecto.

##  Funcionalidades

- Lectura de archivos CSV como fuente de datos.
- Consulta de registros mediante una API REST.
- Búsqueda de información utilizando DNI como parámetro.
- Configuración dinámica de condiciones de filtrado.
- Soporte para múltiples condiciones utilizando lógica `AND` y `OR`.
- Evaluación de operadores de comparación.
- Exportación automática de los registros que cumplen los criterios a un nuevo archivo CSV.
- Separación de responsabilidades mediante módulos independientes.

## Tecnologías utilizadas

| Tecnología | Uso |
|---|---|
| Node.js | Entorno de ejecución |
| JavaScript | Lenguaje de programación |
| Axios | Consumo de APIs REST |
| csv-parser | Lectura de archivos CSV |
| csv-writer | Generación de archivos CSV |
| JSON Server | Simulación de una API REST |
| XLSX | Dependencia para procesamiento de archivos Excel |

## 📁 Estructura del proyecto

```text
qadatafilter/
│
├── input/
│   └── clientes.csv
│
├── src/
│   ├── config.js
│   ├── reader.js
│   ├── api.js
│   ├── filter.js
│   └── exporter.js
│
├── index.js
├── db.json
├── package.json
├── package-lock.json
└── README.md
```

### Descripción de los módulos

| Archivo | Responsabilidad |
|---|---|
| `index.js` | Coordina la ejecución del proceso de filtrado. |
| `config.js` | Centraliza la configuración de la API, condiciones y archivos. |
| `reader.js` | Lee y procesa el archivo CSV de entrada. |
| `api.js` | Realiza las consultas HTTP mediante Axios. |
| `filter.js` | Evalúa las condiciones configuradas para cada registro. |
| `exporter.js` | Genera el archivo CSV con los resultados. |
| `db.json` | Contiene datos de prueba para simular la API mediante JSON Server. |

## 🚀 Instalación

### Requisitos previos

- Node.js instalado.
- npm instalado.
- Git instalado.

### 1. Clonar el repositorio

```bash
git clone https://github.com/Qa-OscarSalasMaluff/qadatafilter.git
```

### 2. Acceder al proyecto

```bash
cd qadatafilter
```

### 3. Instalar dependencias

```bash
npm install
```

##  Ejecución

El proyecto utiliza JSON Server para simular una API REST local.

Para ejecutar el proceso completo se necesitan dos terminales.

### Terminal 1: Iniciar la API mock

```bash
npm run mock
```

Esto inicia JSON Server utilizando el archivo `db.json` en el puerto `3000`.

La API estará disponible en:

```text
http://localhost:3000/clientes
```

### Terminal 2: Ejecutar QaDataFilter

```bash
npm start
```

El sistema realizará automáticamente las siguientes operaciones:

1. Leer el archivo CSV de entrada.
2. Obtener los DNI de los registros.
3. Consultar la API para cada DNI.
4. Evaluar las condiciones configuradas.
5. Seleccionar los registros que cumplen los criterios.
6. Exportar los resultados a un archivo CSV.

## 🔧 Configuración

Toda la configuración del proceso se encuentra centralizada en:

```text
src/config.js
```

### Configuración de la API

```javascript
api: {
    baseUrl: "http://localhost:3000",
    endpoint: "/clientes",
    method: "GET",

    headers: {
        "Content-Type": "application/json"
    },

    searchParameter: "dni"
}
```

Permite definir:

- `baseUrl`: URL base del servicio.
- `endpoint`: Endpoint que se desea consultar.
- `method`: Método HTTP.
- `headers`: Encabezados de la solicitud.
- `searchParameter`: Parámetro utilizado para identificar el registro.

### Configuración de filtros

```javascript
filter: {
    logic: "AND",
    conditions: [
        {
            field: "sueldo",
            operator: ">=",
            value: 1500
        },
        {
            field: "scoring",
            operator: "===",
            value: 1
        }
    ]
}
```

Actualmente se encuentran disponibles los siguientes operadores:

| Operador | Descripción |
|---|---|
| `>` | Mayor que |
| `>=` | Mayor o igual que |
| `<` | Menor que |
| `<=` | Menor o igual que |
| `===` | Igualdad estricta |
| `!==` | Desigualdad estricta |

También es posible configurar la lógica de evaluación:

- `AND`: todas las condiciones deben cumplirse.
- `OR`: al menos una condición debe cumplirse.

### Configuración de archivos

```javascript
files: {
    input: "./input/clientes.csv",
    output: "./output/resultados.csv"
}
```

Permite establecer las rutas de los archivos de entrada y salida.

**Importante:** crear previamente la carpeta `output` en la raíz del proyecto si todavía no existe.

## Formato de entrada

El archivo CSV debe contener una columna `dni`, que será utilizada para consultar los registros en la API.

Ejemplo:

```csv
nombre,apellido,dni
Juan,Perez,30111222
Maria,Gomez,28999111
Pedro,Lopez,32123456
Lucia,Fernandez,27111222
```

## Ejemplo de funcionamiento

Con la configuración actual, QaDataFilter busca clientes que cumplan simultáneamente las siguientes condiciones:

- Sueldo mayor o igual a 1500.
- Scoring igual a 1.

Si la API devuelve los siguientes registros:

| Nombre | Sueldo | Scoring |
|---|---:|---:|
| Juan | 1500 | 1 |
| Maria | 2000 | 1 |
| Pedro | 1500 | 2 |
| Lucia | 2000 | 2 |

Los resultados exportados serán:

| Nombre | Sueldo | Scoring |
|---|---:|---:|
| Juan | 1500 | 1 |
| Maria | 2000 | 1 |

El archivo generado será:

```text
output/resultados.csv
```

## 🧪 Aplicación en QA Automation

QaDataFilter está pensado como una herramienta auxiliar para la preparación y gestión de datos de prueba.

Entre sus posibles aplicaciones se encuentran:

- Identificación de usuarios que cumplen requisitos específicos para ejecutar pruebas.
- Selección de registros mediante criterios de negocio.
- Preparación de datasets para pruebas funcionales y de integración.
- Consulta de información desde servicios REST.
- Automatización de la generación de archivos de datos para pruebas.



## Autor

**Oscar Salas**

GitHub: [@Qa-OscarSalasMaluff](https://github.com/Qa-OscarSalasMaluff)

---

*QaDataFilter – Data preparation and filtering tool for QA Automation.*