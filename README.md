# 🌐 Asistente Multilingüe Terminal

Aplicación web con interfaz estilo terminal hacker que detecta idiomas, traduce textos y analiza sentimientos usando Azure Cognitive Services. Incluye un chatbot integrado para asistencia conversacional.

![Terminal Style](https://img.shields.io/badge/Style-Terminal-39ff14?style=for-the-badge)
![Azure](https://img.shields.io/badge/Azure-Cognitive_Services-0078d4?style=for-the-badge)
![Node.js](https://img.shields.io/badge/Node.js-Express-339933?style=for-the-badge)

## ✨ Características

- 🔍 **Detección automática de idiomas** - Identifica el idioma del texto ingresado
- 🌍 **Traducción instantánea** - Traduce cualquier texto a español
- 😊 **Análisis de sentimientos** - Determina si el texto es positivo, negativo o neutral
- 💬 **Chatbot integrado** - Bot conversacional con interfaz modal elegante
- 🎨 **Interfaz estilo Matrix** - Diseño terminal con efectos neón y lluvia de caracteres
- 🔐 **Seguridad** - Las claves API están protegidas en el backend

## 🛠️ Tecnologías Utilizadas

### Frontend
- HTML5, CSS3, JavaScript
- Canvas API para efectos visuales
- Diseño responsive

### Backend
- Node.js + Express
- Azure Cognitive Services:
  - Language Detection
  - Translator
  - Sentiment Analysis
- Azure Bot Framework

## 📋 Requisitos Previos

Antes de comenzar, asegúrate de tener instalado:

- [Node.js](https://nodejs.org/) (v14 o superior)
- [npm](https://www.npmjs.com/) (incluido con Node.js)

## 🚀 Instalación

### 1. Clonar el repositorio

```bash
git clone https://github.com/nombre_mi_repo.git
cd mi_proyecto
```

### 2. Instalar dependencias

```bash
npm install
```

### 3. Configurar variables de entorno

Crea un archivo `.env` en la raíz del proyecto (usa `.env.example` como referencia):

```env
LANGUAGE_ENDPOINT="https://tu-recurso.cognitiveservices.azure.com/"
LANGUAGE_KEY="tu-clave-language-aqui"
TRANSLATOR_ENDPOINT="https://api.cognitive.microsofttranslator.com/"
TRANSLATOR_KEY="tu-clave-translator-aqui"
TRANSLATOR_REGION="tu-region"
BOT_SECRET="tu-clave-webchat-aqui"
```

⚠️ **Importante**: Nunca compartas tus claves públicamente ni las subas a repositorios(Claves en Doc).

## 💻 Uso

### 1. Iniciar el servidor

```bash
node server.js
```

Deberías ver el mensaje:
```
✅ Servidor en http://localhost:3000
```

### 2. Abrir la aplicación

Abre el archivo `index.html` en tu navegador preferido, o usa:

```bash
# Con Live Server (si lo tienes instalado)
Click derecho <Open With Live server al archivo index.html>
```

### 3. Usar la aplicación

#### Análisis de texto:
1. Escribe cualquier texto en cualquier idioma en el área de texto
2. Haz clic en **"▼ Ejecutar análisis"** o presiona `Ctrl + Enter`
3. Observa los resultados:
   - Idioma detectado
   - Nivel de confianza
   - Traducción al español
   - Análisis de sentimiento

#### Chatbot:
1. Haz clic en el botón flotante 💬 en la esquina inferior derecha
2. Interactúa con el bot en el modal que se abre sobre cosas referente a Python
3. Cierra con el botón ×, haciendo clic fuera del modal, o presionando `Esc`

## 📁 Estructura del Proyecto

```
nombre_proyecto/
├── index.html          # Frontend con interfaz terminal
├── server.js           # Backend API con Express
├── package.json        # Dependencias del proyecto
├── package-lock.json   # Lockfile de dependencias
├── .env               # Variables de entorno (sin subir a Git)
├── .env.example       # Plantilla de variables de entorno
├── .gitignore         # Archivos ignorados por Git
└── README.md          # Documentación del proyecto
```

## 🎨 Capturas de Pantalla

### Interfaz Principal
Terminal con efecto Matrix de fondo, área de entrada de texto y panel de información.

### Análisis de Texto
Resultados animados mostrando idioma, traducción y sentimiento detectados.

### Chatbot Integrado
Modal con el bot conversacional con diseño coherente al tema terminal.

## 🔧 API Endpoints

### `POST /analizar`
Analiza texto ingresado por el usuario.

**Request:**
```json
{
  "texto": "I love programming"
}
```

**Response:**
```json
{
  "language": "en",
  "translation": "Me encanta programar",
  "sentiment": "positive",
  "confidence": 0.98
}
```

### `GET /bot-config`
Obtiene la configuración del bot de forma segura.

**Response:**
```json
{
  "secret": "clave-webchat"
}
```

## 🐛 Solución de Problemas

### El servidor no inicia
- Verifica que tengas Node.js instalado: `node --version`
- Asegúrate de haber ejecutado `npm install`
- Revisa que el puerto 3000 no esté en uso

### Error "Servidor no disponible"
- Confirma que `server.js` esté ejecutándose
- Verifica que las variables en `.env` sean correctas
- Comprueba tu conexión a internet

### El chatbot no carga
- Verifica que `BOT_SECRET` esté configurado en `.env`
- Confirma que el endpoint del bot sea correcto
- Revisa la consola del navegador para errores
