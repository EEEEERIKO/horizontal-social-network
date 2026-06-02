# README: Project Horizontal Social App (CinemaStream)

## 1. Visión General del Proyecto
**CinemaStream** es una aplicación social nativa para Android diseñada específicamente para la comunidad de cineastas y creadores de contenido audiovisual profesional. 

A diferencia de las redes sociales convencionales que priorizan el formato vertical (9:16), esta plataforma rompe el paradigma orientando toda la experiencia de usuario hacia el **formato horizontal (16:9)**. El objetivo es respetar la intención del director y la composición cinematográfica original, permitiendo el descubrimiento, carga y discusión de piezas de video en alta calidad dentro de una interfaz móvil de alto rendimiento.

--- 

## 2. Ficha Técnica
*   **Lenguaje de Programación:** [Kotlin 2.0.21](https://kotlinlang.org/) (JVM 11).
*   **Paradigma de UI:** Programación Declarativa con **Jetpack Compose**.
*   **Arquitectura:** Enfoque **State-Driven UI** (UI dirigida por estados).
*   **Nivel de API Mínimo:** Android 10 (API 29).
*   **Nivel de API de Compilación:** Android 15 Preview (API 36).
*   **Sistema de Construcción:** Gradle (Kotlin DSL) con Version Catalog (`libs.versions.toml`).

---

## 3. Tecnologías y Librerías Utilizadas

| Librería | Propósito |
| :--- | :--- |
| **Jetpack Compose** | Framework principal para la construcción de la interfaz de usuario de forma declarativa. |
| **Coil (Compose Image Loader)** | Gestión asíncrona de imágenes remotas, manejo de caché y optimización de memoria para fotos de perfil y thumbnails. |
| **Material Icons Extended** | Acceso al catálogo completo de iconos de Google para una interfaz más intuitiva. |
| **Material 3** | Implementación de componentes modernos (Switches, TextFields, ProgressBars) con soporte para temas oscuros. |
| **Kotlin Coroutines** | Gestión de hilos para procesos en segundo plano (simulación de carga de archivos). |

---

## 4. Arquitectura del Código
El proyecto sigue una estructura modular organizada por capas para facilitar la escalabilidad:

```
com.unac.project_horizontal_social_app/
├── models/
│   └── Video.kt             // Modelos de datos (Data Classes).
├── ui/
│   ├── theme/               // Definición de colores (Slate/Orange), Tipografía y ThemeWrapper.
│   ├── components/
│   │   ├── Navigation.kt    // Implementación de la BottomBar "Liquid Glass".
│   │   └── GlassComponents.kt // Abstracción de UI: GlassCard y GlassButton.
│   └── screens/
│       ├── HomeFeed.kt      // Feed principal (LazyColumn + LazyRow).
│       ├── DiscoveryScreen.kt // Buscador y filtrado por categorías.
│       ├── UploadScreen.kt  // Máquina de estados para el flujo de carga.
│       ├── MessagesScreen.kt // Lista de mensajería con estados "online".
│       └── ProfileScreen.kt  // Panel de configuración y preferencias.
└── MainActivity.kt          // Punto de entrada, contenedor de navegación y fondo cinemático.
```

---

## 5. Implementaciones Técnicas Destacadas

### A. Estética Glassmorphism (Efecto de Cristal)
Se implementó un lenguaje visual de "cristal" mediante el uso de:
*   **Transparencias Alfa:** Colores con canales hexadecimales específicos (ej. `0x1AFFFFFF` para un 10% de opacidad).
*   **Blur & Gradients:** Uso de `Modifier.blur()` y `Brush.linearGradient` para crear bordes brillantes y fondos desenfocados que simulan profundidad real.

### B. Navegación Basada en Estado
En lugar de fragmentos tradicionales, la app utiliza un estado `activeTab` en el `MainActivity`. Mediante el componente `AnimatedContent`, la aplicación detecta el cambio de estado y ejecuta transiciones suaves (`fadeIn` + `slideIn`) entre las pantallas de Home, Discovery, Upload, Messages y Profile.

### C. Máquina de Estados (Flujo de Upload)
La pantalla de carga (`UploadScreen`) utiliza un `enum` llamado `UploadStep` para gestionar un flujo lógico de 4 pasos:
1.  **DROP:** Selección de archivo.
2.  **DETAILS:** Formulario de metadatos (título/descripción).
3.  **METADATA:** Selección de etiquetas (Mood/Genre) mediante `FilterChips`.
4.  **PUBLISH:** Resumen y barra de progreso animada.

### D. Optimización de Listas
Se implementaron `LazyColumn` (listas verticales) y `LazyRow` (listas horizontales) para garantizar el reciclaje de memoria. Esto permite que la aplicación mantenga un rendimiento de **60 FPS** incluso cargando múltiples imágenes de alta resolución simultáneamente.

---

## 6. Configuración de Seguridad
*   **Permisos:** Se incluyó el permiso `android.permission.INTERNET` en el `AndroidManifest.xml` para permitir la descarga de contenido multimedia dinámico.
*   **Compilación SDK 36:** La app está preparada para las últimas optimizaciones de seguridad y rendimiento de Android 15.

---

## 7. Conclusión
Este proyecto demuestra la capacidad de transformar un diseño web complejo (TSX/Tailwind) en una aplicación móvil nativa robusta. Se hace un uso extensivo de las capacidades de **Kotlin** y **Jetpack Compose** para crear una herramienta que no solo es funcional, sino que ofrece una experiencia de usuario cinematográfica única en el mercado móvil.
