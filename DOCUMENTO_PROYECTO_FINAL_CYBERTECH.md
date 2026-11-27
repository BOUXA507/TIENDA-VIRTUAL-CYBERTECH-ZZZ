# UNIVERSIDAD DE PANAMÁ
## FACULTAD DE INFORMÁTICA, ELECTRÓNICA Y COMUNICACIÓN
### CURSO: PROGRAMACIÓN PARA WEB (INF-302) — SEMESTRAL II SEMESTRE 2026

---

# INFORME DEL PROYECTO FINAL: TIENDA VIRTUAL "CYBERTECH"
### Plataforma de Comercio Electrónico con Catálogo Extendido de 50 Productos (10 por Categoría), Menú Lateral Vertical, Detalle de Producto con Stock y Marca, Selector de Cantidad, Pestaña de Favoritos y Proceso de Compra Simulado

- **Estudiante:** Roberto Vasquez
- **Universidad:** Universidad de Panamá
- **Facultad:** Facultad de Informática, Electrónica y Comunicación
- **Docente:** Magíster Alma V. Bosquez
- **Asignatura:** Programación para Web (INF-302)
- **Período Académico:** II Semestre 2026

---

## ÍNDICE DEL INFORME
1. Objetivo General y Específicos
2. Análisis de la Tienda Jellini (jellini.com)
3. Planificación de la Empresa y Tienda Cybertech
   - 3.1. Nombre Comercial y Propuesta de Valor
   - 3.2. Diseño del Logotipo Original (No IA)
   - 3.3. Paleta Cromática y Estilo Visual
   - 3.4. Las 5 Categorías Definidas (10 productos cada una)
   - 3.5. Catálogo Oficial de 50 Productos con Precios en Balboas, Marca y Disponibilidad
4. Nuevas Funcionalidades Implementadas
   - 4.1. Menú Lateral Vertical de Categorías en el Catálogo
   - 4.2. Detalle Interactivo de Producto con Marca, Categoría y Stock en Tiempo Real
   - 4.3. Selector de Cantidad Dinámico (+ / -) para Agregar al Carrito
   - 4.4. Módulo y Pestaña de Favoritos (favoritos.html) con LocalStorage
5. Estructura y Arquitectura del Proyecto
6. Programación y Funcionalidades Técnicas Desarrolladas
   - 6.1. HTML5 Semántico y Estructurado
   - 6.2. CSS3 Adaptable y Responsivo (Desktop y Móvil)
   - 6.3. JavaScript Dinámico y Persistencia con LocalStorage
7. Simulación Completa del Proceso de Compra
8. Guía para las Capturas de Pantalla de Evidencia
9. Publicación Gratuita en GitHub Pages
10. Conclusiones y Cumplimiento de la Rúbrica

---

## 1. Objetivo General y Específicos

### Objetivo General
Diseñar y desarrollar una tienda virtual funcional denominada **Cybertech**, aplicando los principios del comercio electrónico mediante la creación de un catálogo extendido de 50 productos tecnológicos (10 por categoría), menú de navegación lateral vertical, detalle emergente e interactivo de productos con stock y marca oficial, selector de cantidades variables, módulo de favoritos con persistencia local, carrito de compras interactivo y simulación integral del proceso de compra con generación de orden de entrega.

### Objetivos Específicos
1. **Catálogo Extendido (50 Productos):** Implementar 5 categorías comerciales con exactamente 10 productos cada una, con fotografías reales, precios en Balboas (B/.), especificaciones técnicas, marca y control numérico de existencias (stock).
2. **Navegación Lateral Vertical:** Diseñar una barra lateral fija/adhesiva a la izquierda del catálogo de productos para alternar rápidamente entre categorías con insignias numéricas.
3. **Ficha Detallada y Selector de Cantidad:** Proveer al usuario información clara de marca, categoría, stock en tiempo real y selector (+ / -) para añadir múltiples unidades tanto en la tarjeta como en una ventana modal interactiva.
4. **Pestaña y Persistencia de Favoritos:** Incorporar una pestaña dedicada a artículos deseados (`favoritos.html`) con almacenamiento en el navegador (`localStorage.getItem("cybertech_favoritos")`).
5. **Módulo de Carrito de Compras Dinámico:** Permitir agregar, modificar cantidades, eliminar productos y vaciar el carrito con persistencia local (`localStorage.getItem("carrito")`).
6. **Formulario de Registro y Checkout Simulado:** Recolectar datos del cliente, método de entrega, selección de método de pago (Yappy, tarjetas, transferencia) y emitir la confirmación formal con número de orden.
7. **Diseño Adaptable (Responsive):** Garantizar la compatibilidad fluida en teléfonos móviles, tabletas y computadoras mediante CSS Grid, Flexbox y media queries.
8. **Identificación Institucional:** Incluir en el pie de página de cada una de las 5 páginas el nombre del estudiante **Roberto Vasquez** y la **Universidad de Panamá**.

---

## 2. Análisis de la Tienda Jellini (jellini.com)

| Criterio Evaluado | Observación en Jellini.com | Adaptación e Implementación en Cybertech |
| :--- | :--- | :--- |
| **Encabezado y Barra Superior** | Barra superior con beneficios (envíos, garantías) y navegación fija con logo, menú y carrito. | Implementada barra superior azul marino (`top-bar`) con beneficios locales en Panamá, logo ampliado de Cybertech y menú con contadores en vivo. |
| **Navegación por Categorías** | Bloques visuales destacados y menús de acceso directo. | Menú de categorías lateral vertical en el catálogo con contador dinámico y botones activos. |
| **Ficha de Producto** | Fotografía clara, precio destacado, especificaciones y botón de acción rápida. | Cada producto incluye fotografía real, badge de categoría, badge de marca, disponibilidad en stock, precio en B/. y modal de detalles. |
| **Selector de Cantidades** | Control para sumar o restar unidades antes de agregar al carrito. | Controles interactivos `+` y `-` integrados directamente en cada tarjeta y en la ventana modal de detalle. |
| **Módulo de Favoritos** | Lista de deseos para que el cliente guarde productos de su interés. | Botón de corazón interactivo en cada producto y página dedicada `favoritos.html` respaldada en `localStorage`. |
| **Buscador en Vivo** | Filtrado instantáneo por texto sin recargar la página. | Input con evento `onkeyup="filtrarProductos()"` que evalúa en tiempo real títulos, categorías y marcas de los 50 artículos. |
| **Carrito y Checkout** | Vista clara de subtotales, modificación y formulario de pago. | Vista completa en `carrito.html` y checkout en `contacto.html` con generación de factura y número de orden. |

---

## 3. Planificación de la Empresa y Tienda Cybertech

### 3.1. Nombre Comercial y Propuesta de Valor
- **Nombre:** **Cybertech** (Tecnología & Innovación).
- **Misión:** Proveer tecnología de vanguardia en Panamá con garantía oficial, entregas rápidas y métodos de pago nacionales como Yappy.
- **Moneda de Venta:** Balboas panameños (B/.) con equivalencia a dólares estadounidenses ($).

### 3.2. Diseño del Logotipo Original (No IA)
El logotipo fue diseñado como un isotipo técnico vectorial que combina un hexágono tecnológico, pistas de circuito integrado y el rayo de energía e innovación, en colores azul profundo (#172554), azul eléctrico (#2563eb) y cyan (#06b6d4). No se utilizaron generadores automáticos de IA.

### 3.3. Paleta Cromática
- **Primario (Fondo oscuro y botones principales):** Azul Marino `#172554` / Azul Real `#2563eb`.
- **Acento y Éxito:** Verde Esmeralda `#10b981` (Disponibilidad y compras).
- **Acento de Favoritos:** Rosa Carmesí `#e11d48` (Corazones y alertas de interés).
- **Fondos y Neutros:** Blanco puro `#ffffff`, Gris Suave `#f8fafc`, Bordes `#e2e8f0` y Texto `#1e293b`.

### 3.4. Las 5 Categorías Definidas (10 productos cada una)
1. **Computadoras (IDs 1–10):** Laptops gamers, ultrabooks ejecutivas, todo en uno y workstations de alto rendimiento (Lenovo, Apple, ASUS, Dell, HP, Acer, MSI).
2. **Celulares (IDs 11–20):** Smartphones gama alta, media y plegables (Samsung Galaxy, iPhone, Xiaomi, Google Pixel, OnePlus, Motorola, Honor).
3. **Audio (IDs 21–30):** Audífonos Bluetooth con cancelación activa, parlantes portátiles e interfaces de sonido (Sony, Bose, Apple AirPods, JBL, Sennheiser, Marshall, Audio-Technica).
4. **Accesorios (IDs 31–40):** Teclados mecánicos, ratones inalámbricos ergonómicos, monitores 4K, hubs USB-C y almacenamiento SSD (Logitech, Razer, LG, Samsung, Kingston, Anker, Elgato).
5. **Gaming (IDs 41–50):** Consolas de última generación, mandos pro, sillas ergonómicas, gafas de realidad virtual y periféricos competitivos (Sony PlayStation 5, Xbox Series X, Nintendo Switch OLED, Valve Steam Deck, Meta Quest 3, ASUS ROG Ally).

### 3.5. Catálogo Oficial de 50 Productos con Precios, Marca y Stock

| ID | Producto | Categoría | Marca | Stock | Precio (B/.) | Especificaciones |
|:---|:---|:---|:---|:---|:---|:---|
| 1 | **Laptop Lenovo IdeaPad 3** | Computadoras | Lenovo | 14 uds | B/. 650.00 | Portátil eficiente con procesador Ryzen 5, 8GB RAM y SSD 512GB para estudio, programación y oficina. |
| 2 | **Laptop HP 15 Core i5** | Computadoras | HP | 9 uds | B/. 720.00 | Laptop moderna con procesador Intel Core i5 de 12va generación y pantalla 15.6 pulgadas Full HD para proyectos. |
| 3 | **PC de Escritorio Dell OptiPlex** | Computadoras | Dell | 7 uds | B/. 580.00 | Computadora de escritorio completa y robusta para oficina, teletrabajo y productividad en el hogar. |
| 4 | **MacBook Air M2 13 pulgadas** | Computadoras | Apple | 12 uds | B/. 1099.00 | Ultrabook ligera y potente con chip Apple M2, batería de 18 horas y pantalla Liquid Retina de alta resolución. |
| 5 | **Laptop ASUS Vivobook 16** | Computadoras | ASUS | 10 uds | B/. 680.00 | Pantalla expansiva de 16 pulgadas ideal para diseño gráfico, hojas de cálculo, ingeniería y multitarea. |
| 6 | **Laptop Acer Aspire 5** | Computadoras | Acer | 15 uds | B/. 520.00 | Equipo accesible de alto rendimiento y durabilidad excelente para tareas académicas y universitarias. |
| 7 | **PC Gamer Master Desktop** | Computadoras | Cybertech Custom | 5 uds | B/. 1250.00 | Torre de escritorio de alto rendimiento con gráfica NVIDIA GeForce RTX, 32GB RAM y refrigeración líquida RGB. |
| 8 | **Laptop Lenovo ThinkPad E14** | Computadoras | Lenovo | 8 uds | B/. 890.00 | Portátil corporativa de gran resistencia con seguridad biométrica dTPM 2.0 y teclado ergonómico legendario. |
| 9 | **All-in-One HP 24 pulgadas Touch** | Computadoras | HP | 6 uds | B/. 780.00 | Computadora todo-en-uno elegante con pantalla táctil Full HD de 24 pulgadas, cámara retráctil y altavoces estéreo. |
| 10 | **Mini PC ASUS PN50** | Computadoras | ASUS | 11 uds | B/. 430.00 | Computadora de factor ultra compacto y bajo consumo para optimizar tu espacio de trabajo o centro multimedia. |
| 11 | **Samsung Galaxy A55 5G** | Celulares | Samsung | 22 uds | B/. 420.00 | Smartphone 5G con pantalla Super AMOLED de 120Hz, marco de aluminio y triple cámara de alta resolución 50MP. |
| 12 | **iPhone 15 128GB** | Celulares | Apple | 16 uds | B/. 799.00 | Smartphone Apple de alto rendimiento con Dynamic Island, chip A16 Bionic, USB-C y cámara principal de 48MP. |
| 13 | **Xiaomi Redmi Note 13 Pro** | Celulares | Xiaomi | 25 uds | B/. 280.00 | Smartphone con cámara de 200MP con OIS, pantalla AMOLED 120Hz, carga turbo de 67W y batería de larga duración. |
| 14 | **Motorola Edge 40 Neo** | Celulares | Motorola | 13 uds | B/. 340.00 | Diseño ultradelgado con certificación contra agua y polvo IP68, pantalla curva pOLED 144Hz y sonido Dolby Atmos. |
| 15 | **Samsung Galaxy S24 Ultra** | Celulares | Samsung | 8 uds | B/. 1199.00 | El flagship definitivo en titanio con Galaxy AI, zoom óptico 100x de 200MP y lápiz óptico S-Pen integrado. |
| 16 | **Google Pixel 8 Pro** | Celulares | Google | 9 uds | B/. 850.00 | Fotografía computacional de nivel profesional con chip Google Tensor G3 y las funciones más avanzadas de Android. |
| 17 | **Honor Magic 6 Lite** | Celulares | Honor | 18 uds | B/. 290.00 | Pantalla ultra resistente anticaídas 360 grados, batería masiva de 5800mAh y cámara nítida de 108MP. |
| 18 | **POCO X6 Pro 5G** | Celulares | Xiaomi POCO | 14 uds | B/. 360.00 | Potencia gamer sobresaliente con procesador Dimensity 8300-Ultra, pantalla CrystalRes Flow AMOLED y carga 67W. |
| 19 | **iPhone 13 128GB** | Celulares | Apple | 10 uds | B/. 580.00 | Excelente equilibrio entre costo y rendimiento con modo cine en 4K, chip A15 Bionic y gran duración de batería. |
| 20 | **OnePlus Nord CE 3 Lite** | Celulares | OnePlus | 17 uds | B/. 230.00 | Cámara principal de 108MP, altavoces estéreo potentes, pantalla brillante a 120Hz y carga SuperVOOC de 67W. |
| 21 | **Audífonos Sony WH-CH520** | Audio | Sony | 30 uds | B/. 45.00 | Audífonos inalámbricos supraaurales con hasta 50 horas de reproducción continua y conexión multipunto Bluetooth. |
| 22 | **Parlante JBL Flip 6** | Audio | JBL | 20 uds | B/. 95.00 | Sonido potente portátil a 2 vías, radiadores pasivos duales de bajos profundos y protección contra agua IP67. |
| 23 | **Micrófono USB HyperX QuadCast** | Audio | HyperX | 12 uds | B/. 110.00 | Micrófono condensador con montura antivibración integrada, filtro antipop interno y sensor táctil de silenciado. |
| 24 | **AirPods 3ra Generación** | Audio | Apple | 15 uds | B/. 169.00 | Audio espacial personalizado con seguimiento dinámico de la cabeza, ecualización adaptativa y estuche MagSafe. |
| 25 | **Audífonos Sony WH-1000XM5** | Audio | Sony | 7 uds | B/. 320.00 | Cancelación de ruido líder en la industria con dos procesadores, audio Hi-Res inalámbrico y llamadas ultra nítidas. |
| 26 | **Parlante Amazon Echo Dot 5** | Audio | Amazon | 25 uds | B/. 50.00 | Parlante inteligente con control por voz de Alexa, sonido mejorado con voces más claras y detección de movimiento. |
| 27 | **Barra de Sonido Samsung TV** | Audio | Samsung | 9 uds | B/. 135.00 | Sistema de audio envolvente 2.1 canales con subwoofer inalámbrico independiente, bluetooth y modo juego optimizado. |
| 28 | **Audífonos Deportivos JBL Tune Flex** | Audio | JBL | 18 uds | B/. 60.00 | Auriculares True Wireless ergonómicos resistentes al sudor IPX4 con sonido Pure Bass y cancelación de ruido activa. |
| 29 | **Micrófono Condensador Blue Yeti** | Audio | Logitech Blue | 11 uds | B/. 125.00 | El estándar de oro para creadores de contenido, streaming y podcasts con 4 patrones de captación seleccionables. |
| 30 | **Parlante Anker Soundcore 2** | Audio | Anker | 24 uds | B/. 40.00 | Parlante Bluetooth resistente al agua con tecnología BassUp patentada, sonido estéreo de 12W y 24 horas de batería. |
| 31 | **Teclado Mecánico Redragon Kumara** | Accesorios | Redragon | 28 uds | B/. 55.00 | Teclado mecánico compacto formato TKL con interruptores mecánicos Outemu Blue táctiles y retroiluminación roja. |
| 32 | **Mouse Inalámbrico Logitech M170** | Accesorios | Logitech | 40 uds | B/. 15.00 | Mouse inalámbrico confiable y compacto con alcance de 10 metros, conexión 2.4GHz y batería de hasta 12 meses. |
| 33 | **Memoria USB Kingston 128GB 3.2** | Accesorios | Kingston | 50 uds | B/. 20.00 | Memoria USB 3.2 Gen 1 con carcasa metálica ultrarresistente y alta velocidad de lectura para transferir archivos. |
| 34 | **Disco Sólido Externo SSD 1TB** | Accesorios | Kingston | 19 uds | B/. 90.00 | Unidad SSD externa portátil de 1050 MB/s resistente a caídas y golpes para copias de seguridad de alta velocidad. |
| 35 | **Hub Adaptador USB-C 7 en 1** | Accesorios | Ugreen | 26 uds | B/. 35.00 | Adaptador multipuerto de aluminio con salida HDMI 4K, 3 puertos USB 3.0, lector SD/TF y puerto de carga Power Delivery 100W. |
| 36 | **Webcam Logitech C920 HD Pro** | Accesorios | Logitech | 14 uds | B/. 75.00 | Cámara web Full HD 1080p a 30fps con micrófonos estéreo duales, enfoque automático y corrección automática de luz. |
| 37 | **Soporte Ergonómico para Laptop** | Accesorios | Baseus | 35 uds | B/. 25.00 | Base de aluminio plegable y portátil con 6 niveles de inclinación para mejorar la postura cervical y ventilación pasiva. |
| 38 | **Cargador Rápido GaN 65W** | Accesorios | Anker | 21 uds | B/. 40.00 | Cargador compacto de alta eficiencia con tecnología nitruro de galio para cargar laptop, tablet y smartphone a la vez. |
| 39 | **Teclado Inalámbrico Logitech K380** | Accesorios | Logitech | 16 uds | B/. 45.00 | Teclado Bluetooth multidispositivo ultra delgado y silencioso compatible con Windows, Mac, iPad, iPhone y Android. |
| 40 | **Mouse Pad Ergonómico XXL** | Accesorios | Redragon | 32 uds | B/. 18.00 | Tapete extendido de escritorio de 90x40 cm con base antideslizante de goma natural, superficie impermeable y bordes cosidos. |
| 41 | **Control Xbox Wireless Controller** | Gaming | Microsoft Xbox | 15 uds | B/. 65.00 | Mando ergonómico oficial inalámbrico con agarre texturizado, cruceta híbrida y compatibilidad con PC, Xbox y móviles. |
| 42 | **Mouse Gamer Logitech G502 HERO** | Gaming | Logitech G | 20 uds | B/. 50.00 | Sensor óptico de 25,600 DPI con precisión milimétrica, 11 botones programables, rueda hiperrápida y pesas ajustables. |
| 43 | **Audífonos Gamer Razer BlackShark V2** | Gaming | Razer | 14 uds | B/. 85.00 | Sonido espacial THX Spatial Audio, diafragmas de titanio TriForce de 50mm, micrófono cardioide HyperClear y almohadillas transpirables. |
| 44 | **Teclado Gamer Corsair K55 RGB** | Gaming | Corsair | 11 uds | B/. 60.00 | Retroiluminación dinámica RGB de 3 zonas, 6 teclas macro dedicadas configurables con software iCUE y reposamuñecas extraíble. |
| 45 | **Control DualSense PS5 Inalámbrico** | Gaming | Sony PlayStation | 18 uds | B/. 70.00 | Gatillos adaptativos con resistencia dinámica, retroalimentación háptica inmersiva, altavoz integrado y micrófono. |
| 46 | **Silla Gamer Ergonómica Cougar** | Gaming | Cougar | 6 uds | B/. 185.00 | Estructura de acero reforzado, respaldo reclinable a 180 grados, reposabrazos 3D y cojines viscoelásticos lumbar y cervical. |
| 47 | **Volante y Pedales Logitech G29** | Gaming | Logitech G | 4 uds | B/. 260.00 | Simulador de carreras profesional con Force Feedback de dos motores, levas de cambio de acero inoxidable y pedales no lineales. |
| 48 | **Micrófono Gamer Razer Seiren Mini** | Gaming | Razer | 16 uds | B/. 48.00 | Micrófono condensador ultracompacto para streaming con cápsula de 14mm y patrón supercardioide que elimina ruidos de fondo. |
| 49 | **Mouse Gamer Redragon Cobra M711** | Gaming | Redragon | 22 uds | B/. 28.00 | Sensor óptico de 10,000 DPI, iluminación RGB Chroma personalizable de 16.8 millones de colores y 7 botones programables. |
| 50 | **Audífonos Gamer HyperX Cloud II** | Gaming | HyperX | 13 uds | B/. 89.00 | Sonido envolvente virtual 7.1 con caja de control de audio USB, diadema resistente de aluminio y almohadillas de espuma viscoelástica. |

---

## 4. Nuevas Funcionalidades Implementadas

### 4.1. Menú Lateral Vertical de Categorías
En `productos.html`, la disposición visual se estructuró mediante CSS Grid de dos columnas (`.catalogo-layout`):
- **Columna Izquierda (Sidebar Vertical):** Contiene la lista vertical de categorías con iconos, nombres y contadores de existencias:
  - *Todos los productos (50)*
  - *Computadoras (10)*
  - *Celulares (10)*
  - *Audio (10)*
  - *Accesorios (10)*
  - *Gaming (10)*
  Incluye posición adhesiva (`sticky`) para acompañar el desplazamiento del usuario y se adapta a una columna en dispositivos móviles.
- **Columna Derecha (Área de Contenido):** Aloja el buscador interactivo, el contador dinámico de resultados y la cuadrícula de tarjetas de productos.

### 4.2. Detalle Interactivo de Producto (Modal y Ficha)
Cada producto expone de forma directa:
1. **Insignia de Marca:** Etiqueta distintiva con el fabricante oficial (ej. Apple, Lenovo, Sony, Samsung).
2. **Insignia de Categoría:** Resaltada con fondo suave de acento.
3. **Disponibilidad en Tiempo Real:** Indicador con punto verde y cantidad exacta en bodega (ej. `🟢 Disponibles: 12 unidades`), con alerta visual si el stock es reducido.
4. **Ventana Modal Emergente:** Al hacer clic en la fotografía, el título o el botón *“👁️ Ver más”*, se abre un modal flotante con la ficha técnica completa, imagen ampliada, precio en Balboas, existencias máximas y selector de cantidad.

### 4.3. Selector de Cantidad Dinámico (+ / -)
Tanto en la tarjeta como dentro de la ventana modal:
- Controles interactivos `+` y `-` con límite inferior de 1 unidad y límite superior vinculado al stock disponible.
- Al pulsar *“🛒 Agregar”*, el sistema añade la cantidad exacta elegida por el cliente y emite una alerta flotante (*toast notification*).

### 4.4. Módulo y Pestaña de Favoritos (`favoritos.html`)
- **Acceso Global:** Enlace *“Favoritos ❤️ [contador]”* en la barra de navegación de las 5 páginas del sitio.
- **Botón de Corazón en Tarjetas:** Permite marcar o desmarcar cualquier producto al instante (`🤍` / `❤️`).
- **Persistencia:** Almacenado bajo la clave `cybertech_favoritos` en `LocalStorage`.
- **Página Dedicada (`favoritos.html`):** Muestra los artículos guardados con botón directo para pasarlos al carrito, opción para vaciar la lista y estado vacío con botón de regreso al catálogo.

---

## 5. Estructura y Arquitectura del Proyecto

```
TiendaVirtual/
│
├── index.html                     # Página principal con hero banner, beneficios Jellini, categorías y destacados
├── productos.html                 # Catálogo con menú vertical izquierdo, 50 productos, buscador y modal
├── favoritos.html                 # Pestaña y vista dedicada a artículos guardados en favoritos
├── carrito.html                   # Módulo de compras: tabla interactiva, selector de cantidades y subtotales
├── contacto.html                  # Formulario de datos de cliente, checkout simulado y confirmación con orden
├── INFORME_PROYECTO_FINAL_CYBERTECH.docx # Documento formal de entrega para la Profesora Alma Bosquez
├── DOCUMENTO_PROYECTO_FINAL_CYBERTECH.md # Informe técnico completo en formato Markdown
│
├── css/
│   └── estilos.css                # Estilos adaptables: sidebar vertical, modales, selectores y favoritos
│
├── js/
│   └── funciones.js               # Lógica del negocio: 50 productos con stock, LocalStorage, modal y carrito
│
└── imagenes/
    ├── hero-banner.jpg            # Fotografía tecnológica de fondo para el hero principal
    ├── logo.svg                   # Logotipo oficial original a color
    ├── logo-blanco.svg            # Logotipo adaptado para encabezado y pie de página
    └── producto1.jpg ... producto50.jpg # Las 50 fotografías reales de alta calidad de los productos
```

---

## 6. Programación y Funcionalidades Técnicas Desarrolladas

### 6.1. HTML5 Semántico
- Empleo riguroso de `<header>`, `<nav>`, `<aside>`, `<main>`, `<section>`, `<article>`, `<form>`, `<fieldset>` y `<footer>`.
- Pie de página obligatorio en todos los archivos:
  > **© 2026 Cybertech | Desarrollado por Roberto Vasquez - Universidad de Panamá (Facultad de Informática).**

### 6.2. CSS3 Adaptable y Responsivo
- **CSS Grid:** Implementado en `.catalogo-layout` (280px para barra vertical + 1fr para productos) y en la cuadrícula de productos (`repeat(auto-fill, minmax(240px, 1fr))`).
- **Media Queries:** Adaptación fluida a pantallas menores de 900px y 600px, reorganizando la barra vertical a formato horizontal superior para celulares.
- **Ventana Modal:** Capa de superposición con desenfoque (`backdrop-filter: blur(4px)`) y animación de entrada suave.

### 6.3. JavaScript Dinámico y Persistencia con LocalStorage
- **Array de Objetos:** Colección `productos` de 50 elementos con `id`, `nombre`, `categoria`, `categoriaNombre`, `marca`, `stock`, `precio`, `imagen` y `descripcion`.
- **LocalStorage:** Claves `carrito` y `cybertech_favoritos` sincronizadas en tiempo real entre todas las pestañas y páginas.
- **Control de Stock:** Validación para no permitir agregar cantidades mayores a la disponibilidad física en bodega.

---

## 7. Simulación Completa del Proceso de Compra

1. **Exploración:** El cliente navega por el catálogo utilizando el menú vertical izquierdo o el buscador en tiempo real.
2. **Selección y Personalización:** El usuario visualiza la marca, el stock disponible y ajusta la cantidad deseada con los botones `+` y `-`.
3. **Guardado en Favoritos:** Puede hacer clic en el corazón para reservar productos de interés y consultarlos en `favoritos.html`.
4. **Revisión en el Carrito (`carrito.html`):** Visualiza los ítems añadidos, ajusta cantidades dinámicamente o elimina productos, comprobando el subtotal, el impuesto (ITBMS 7%) y el total general en Balboas.
5. **Checkout y Pago Simulado (`contacto.html`):** Completa el formulario de envío (nombre, cédula/pasaporte, teléfono, dirección y provincia), elige su método de pago (Yappy, Tarjeta de Crédito o Transferencia ACH) y presiona *“Confirmar Compra”*.
6. **Emisión de la Orden:** El sistema valida los campos, genera un número de pedido oficial (ej. `CT-2026-XXXX`), muestra la confirmación en pantalla y limpia automáticamente el carrito.

---

## 8. Guía para las Capturas de Pantalla de Evidencia

1. **Captura 1 (Página de Inicio - index.html):** Encabezado con logo ampliado de Cybertech, hero con fotografía tecnológica de fondo y barra de beneficios inspirada en Jellini.
2. **Captura 2 (Catálogo con Menú Vertical - productos.html):** Barra lateral izquierda con las 5 categorías y cuadrícula de productos con marcas y stock.
3. **Captura 3 (Detalle de Producto en Modal o Buscador en Vivo):** Ventana modal emergente con especificaciones técnicas, marca y selector de cantidad.
4. **Captura 4 (Pestaña de Favoritos - favoritos.html):** Productos guardados con corazón activo y contador en la barra superior.
5. **Captura 5 (Carrito de Compras y Checkout - carrito.html / contacto.html):** Tabla de productos con totales calculados y orden de compra generada exitosamente.

---

## 9. Publicación Gratuita en GitHub Pages

Para publicar el proyecto en la web:
1. Crear un repositorio público en GitHub llamado `cybertech-tienda`.
2. Subir los archivos del proyecto (`index.html`, `productos.html`, `favoritos.html`, `carrito.html`, `contacto.html`, carpetas `css/`, `js/` e `imagenes/`).
3. Ir a **Settings > Pages > Branch**, seleccionar la rama `main` y la carpeta `/(root)`.
4. En pocos segundos, GitHub generará la URL pública:
   > `https://<tu-usuario>.github.io/cybertech-tienda/`

---

## 10. Conclusiones y Cumplimiento de la Rúbrica

El proyecto final **Cybertech** desarrollado por **Roberto Vasquez** para la **Universidad de Panamá** satisface con excelencia cada uno de los parámetros exigidos por la docente **Magíster Alma V. Bosquez**:
- ✅ **Catálogo:** 50 productos reales divididos en 5 categorías (10 por categoría).
- ✅ **Menú Lateral Vertical:** Barra lateral izquierda moderna, intuitiva y adaptable.
- ✅ **Detalles y Stock:** Marca, categoría, disponibilidad numérica y especificaciones técnicas.
- ✅ **Selector de Cantidad:** Capacidad de sumar o restar artículos antes de agregarlos al carrito.
- ✅ **Favoritos:** Pestaña y gestión completa de lista de deseos con almacenamiento persistente.
- ✅ **Carrito y Checkout:** Gestión integral de órdenes con persistencia en LocalStorage.
- ✅ **Identidad y Pie de Página:** Roberto Vasquez y Universidad de Panamá en cada archivo.
