// ==========================================================================
// CYBERTECH - SISTEMA DE COMERCIO ELECTRÓNICO (JavaScript)
// Universidad de Panamá - Facultad de Informática
// Asignatura: Programación para Web - Semestral II Semestre 2026
// Estudiante: Roberto Vasquez | Docente: Magíster Alma V. Bosquez
// ==========================================================================

// ==========================================
// 1. CATÁLOGO DE PRODUCTOS (50 productos, 10 por categoría)
// ==========================================
const productos = [
    // COMPUTADORAS (1 a 10)
    { id: 1, nombre: "Laptop Lenovo IdeaPad 3", marca: "Lenovo", categoria: "computadoras", categoriaNombre: "Computadoras", precio: 650.00, stock: 14, descripcion: "Portátil eficiente con procesador Ryzen 5, 8GB RAM y SSD 512GB para estudio, programación y oficina.", imagen: "imagenes/producto1.jpg" },
    { id: 2, nombre: "Laptop HP 15 Core i5", marca: "HP", categoria: "computadoras", categoriaNombre: "Computadoras", precio: 720.00, stock: 9, descripcion: "Laptop moderna con procesador Intel Core i5 de 12va generación y pantalla 15.6 pulgadas Full HD para proyectos.", imagen: "imagenes/producto2.jpg" },
    { id: 3, nombre: "PC de Escritorio Dell OptiPlex", marca: "Dell", categoria: "computadoras", categoriaNombre: "Computadoras", precio: 580.00, stock: 7, descripcion: "Computadora de escritorio completa y robusta para oficina, teletrabajo y productividad en el hogar.", imagen: "imagenes/producto3.jpg" },
    { id: 4, nombre: "MacBook Air M2 13 pulgadas", marca: "Apple", categoria: "computadoras", categoriaNombre: "Computadoras", precio: 1099.00, stock: 12, descripcion: "Ultrabook ligera y potente con chip Apple M2, batería de 18 horas y pantalla Liquid Retina de alta resolución.", imagen: "imagenes/producto4.jpg" },
    { id: 5, nombre: "Laptop ASUS Vivobook 16", marca: "ASUS", categoria: "computadoras", categoriaNombre: "Computadoras", precio: 680.00, stock: 10, descripcion: "Pantalla expansiva de 16 pulgadas ideal para diseño gráfico, hojas de cálculo, ingeniería y multitarea.", imagen: "imagenes/producto5.jpg" },
    { id: 6, nombre: "Laptop Acer Aspire 5", marca: "Acer", categoria: "computadoras", categoriaNombre: "Computadoras", precio: 520.00, stock: 15, descripcion: "Equipo accesible de alto rendimiento y durabilidad excelente para tareas académicas y universitarias.", imagen: "imagenes/producto6.jpg" },
    { id: 7, nombre: "PC Gamer Master Desktop", marca: "Cybertech Custom", categoria: "computadoras", categoriaNombre: "Computadoras", precio: 1250.00, stock: 5, descripcion: "Torre de escritorio de alto rendimiento con gráfica NVIDIA GeForce RTX, 32GB RAM y refrigeración líquida RGB.", imagen: "imagenes/producto7.jpg" },
    { id: 8, nombre: "Laptop Lenovo ThinkPad E14", marca: "Lenovo", categoria: "computadoras", categoriaNombre: "Computadoras", precio: 890.00, stock: 8, descripcion: "Portátil corporativa de gran resistencia con seguridad biométrica dTPM 2.0 y teclado ergonómico legendario.", imagen: "imagenes/producto8.jpg" },
    { id: 9, nombre: "All-in-One HP 24 pulgadas Touch", marca: "HP", categoria: "computadoras", categoriaNombre: "Computadoras", precio: 780.00, stock: 6, descripcion: "Computadora todo-en-uno elegante con pantalla táctil Full HD de 24 pulgadas, cámara retráctil y altavoces estéreo.", imagen: "imagenes/producto9.jpg" },
    { id: 10, nombre: "Mini PC ASUS PN50", marca: "ASUS", categoria: "computadoras", categoriaNombre: "Computadoras", precio: 430.00, stock: 11, descripcion: "Computadora de factor ultra compacto y bajo consumo para optimizar tu espacio de trabajo o centro multimedia.", imagen: "imagenes/producto10.jpg" },

    // CELULARES (11 a 20)
    { id: 11, nombre: "Samsung Galaxy A55 5G", marca: "Samsung", categoria: "celulares", categoriaNombre: "Celulares", precio: 420.00, stock: 22, descripcion: "Smartphone 5G con pantalla Super AMOLED de 120Hz, marco de aluminio y triple cámara de alta resolución 50MP.", imagen: "imagenes/producto11.jpg" },
    { id: 12, nombre: "iPhone 15 128GB", marca: "Apple", categoria: "celulares", categoriaNombre: "Celulares", precio: 799.00, stock: 16, descripcion: "Smartphone Apple de alto rendimiento con Dynamic Island, chip A16 Bionic, USB-C y cámara principal de 48MP.", imagen: "imagenes/producto12.jpg" },
    { id: 13, nombre: "Xiaomi Redmi Note 13 Pro", marca: "Xiaomi", categoria: "celulares", categoriaNombre: "Celulares", precio: 280.00, stock: 25, descripcion: "Smartphone con cámara de 200MP con OIS, pantalla AMOLED 120Hz, carga turbo de 67W y batería de larga duración.", imagen: "imagenes/producto13.jpg" },
    { id: 14, nombre: "Motorola Edge 40 Neo", marca: "Motorola", categoria: "celulares", categoriaNombre: "Celulares", precio: 340.00, stock: 13, descripcion: "Diseño ultradelgado con certificación contra agua y polvo IP68, pantalla curva pOLED 144Hz y sonido Dolby Atmos.", imagen: "imagenes/producto14.jpg" },
    { id: 15, nombre: "Samsung Galaxy S24 Ultra", marca: "Samsung", categoria: "celulares", categoriaNombre: "Celulares", precio: 1199.00, stock: 8, descripcion: "El flagship definitivo en titanio con Galaxy AI, zoom óptico 100x de 200MP y lápiz óptico S-Pen integrado.", imagen: "imagenes/producto15.jpg" },
    { id: 16, nombre: "Google Pixel 8 Pro", marca: "Google", categoria: "celulares", categoriaNombre: "Celulares", precio: 850.00, stock: 9, descripcion: "Fotografía computacional de nivel profesional con chip Google Tensor G3 y las funciones más avanzadas de Android.", imagen: "imagenes/producto16.jpg" },
    { id: 17, nombre: "Honor Magic 6 Lite", marca: "Honor", categoria: "celulares", categoriaNombre: "Celulares", precio: 290.00, stock: 18, descripcion: "Pantalla ultra resistente anticaídas 360 grados, batería masiva de 5800mAh y cámara nítida de 108MP.", imagen: "imagenes/producto17.jpg" },
    { id: 18, nombre: "POCO X6 Pro 5G", marca: "Xiaomi POCO", categoria: "celulares", categoriaNombre: "Celulares", precio: 360.00, stock: 14, descripcion: "Potencia gamer sobresaliente con procesador Dimensity 8300-Ultra, pantalla CrystalRes Flow AMOLED y carga 67W.", imagen: "imagenes/producto18.jpg" },
    { id: 19, nombre: "iPhone 13 128GB", marca: "Apple", categoria: "celulares", categoriaNombre: "Celulares", precio: 580.00, stock: 10, descripcion: "Excelente equilibrio entre costo y rendimiento con modo cine en 4K, chip A15 Bionic y gran duración de batería.", imagen: "imagenes/producto19.jpg" },
    { id: 20, nombre: "OnePlus Nord CE 3 Lite", marca: "OnePlus", categoria: "celulares", categoriaNombre: "Celulares", precio: 230.00, stock: 17, descripcion: "Cámara principal de 108MP, altavoces estéreo potentes, pantalla brillante a 120Hz y carga SuperVOOC de 67W.", imagen: "imagenes/producto20.jpg" },

    // AUDIO (21 a 30)
    { id: 21, nombre: "Audífonos Sony WH-CH520", marca: "Sony", categoria: "audio", categoriaNombre: "Audio", precio: 45.00, stock: 30, descripcion: "Audífonos inalámbricos supraaurales con hasta 50 horas de reproducción continua y conexión multipunto Bluetooth.", imagen: "imagenes/producto21.jpg" },
    { id: 22, nombre: "Parlante JBL Flip 6", marca: "JBL", categoria: "audio", categoriaNombre: "Audio", precio: 95.00, stock: 20, descripcion: "Sonido potente portátil a 2 vías, radiadores pasivos duales de bajos profundos y protección contra agua IP67.", imagen: "imagenes/producto22.jpg" },
    { id: 23, nombre: "Micrófono USB HyperX QuadCast", marca: "HyperX", categoria: "audio", categoriaNombre: "Audio", precio: 110.00, stock: 12, descripcion: "Micrófono condensador con montura antivibración integrada, filtro antipop interno y sensor táctil de silenciado.", imagen: "imagenes/producto23.jpg" },
    { id: 24, nombre: "AirPods 3ra Generación", marca: "Apple", categoria: "audio", categoriaNombre: "Audio", precio: 169.00, stock: 15, descripcion: "Audio espacial personalizado con seguimiento dinámico de la cabeza, ecualización adaptativa y estuche MagSafe.", imagen: "imagenes/producto24.jpg" },
    { id: 25, nombre: "Audífonos Sony WH-1000XM5", marca: "Sony", categoria: "audio", categoriaNombre: "Audio", precio: 320.00, stock: 7, descripcion: "Cancelación de ruido líder en la industria con dos procesadores, audio Hi-Res inalámbrico y llamadas ultra nítidas.", imagen: "imagenes/producto25.jpg" },
    { id: 26, nombre: "Parlante Amazon Echo Dot 5", marca: "Amazon", categoria: "audio", categoriaNombre: "Audio", precio: 50.00, stock: 25, descripcion: "Parlante inteligente con control por voz de Alexa, sonido mejorado con voces más claras y detección de movimiento.", imagen: "imagenes/producto26.jpg" },
    { id: 27, nombre: "Barra de Sonido Samsung TV", marca: "Samsung", categoria: "audio", categoriaNombre: "Audio", precio: 135.00, stock: 9, descripcion: "Sistema de audio envolvente 2.1 canales con subwoofer inalámbrico independiente, bluetooth y modo juego optimizado.", imagen: "imagenes/producto27.jpg" },
    { id: 28, nombre: "Audífonos Deportivos JBL Tune Flex", marca: "JBL", categoria: "audio", categoriaNombre: "Audio", precio: 60.00, stock: 18, descripcion: "Auriculares True Wireless ergonómicos resistentes al sudor IPX4 con sonido Pure Bass y cancelación de ruido activa.", imagen: "imagenes/producto28.jpg" },
    { id: 29, nombre: "Micrófono Condensador Blue Yeti", marca: "Logitech Blue", categoria: "audio", categoriaNombre: "Audio", precio: 125.00, stock: 11, descripcion: "El estándar de oro para creadores de contenido, streaming y podcasts con 4 patrones de captación seleccionables.", imagen: "imagenes/producto29.jpg" },
    { id: 30, nombre: "Parlante Anker Soundcore 2", marca: "Anker", categoria: "audio", categoriaNombre: "Audio", precio: 40.00, stock: 24, descripcion: "Parlante Bluetooth resistente al agua con tecnología BassUp patentada, sonido estéreo de 12W y 24 horas de batería.", imagen: "imagenes/producto30.jpg" },

    // ACCESORIOS (31 a 40)
    { id: 31, nombre: "Teclado Mecánico Redragon Kumara", marca: "Redragon", categoria: "accesorios", categoriaNombre: "Accesorios", precio: 55.00, stock: 28, descripcion: "Teclado mecánico compacto formato TKL con interruptores mecánicos Outemu Blue táctiles y retroiluminación roja.", imagen: "imagenes/producto31.jpg" },
    { id: 32, nombre: "Mouse Inalámbrico Logitech M170", marca: "Logitech", categoria: "accesorios", categoriaNombre: "Accesorios", precio: 15.00, stock: 40, descripcion: "Mouse inalámbrico confiable y compacto con alcance de 10 metros, conexión 2.4GHz y batería de hasta 12 meses.", imagen: "imagenes/producto32.jpg" },
    { id: 33, nombre: "Memoria USB Kingston 128GB 3.2", marca: "Kingston", categoria: "accesorios", categoriaNombre: "Accesorios", precio: 20.00, stock: 50, descripcion: "Memoria USB 3.2 Gen 1 con carcasa metálica ultrarresistente y alta velocidad de lectura para transferir archivos.", imagen: "imagenes/producto33.jpg" },
    { id: 34, nombre: "Disco Sólido Externo SSD 1TB", marca: "Kingston", categoria: "accesorios", categoriaNombre: "Accesorios", precio: 90.00, stock: 19, descripcion: "Unidad SSD externa portátil de 1050 MB/s resistente a caídas y golpes para copias de seguridad de alta velocidad.", imagen: "imagenes/producto34.jpg" },
    { id: 35, nombre: "Hub Adaptador USB-C 7 en 1", marca: "Ugreen", categoria: "accesorios", categoriaNombre: "Accesorios", precio: 35.00, stock: 26, descripcion: "Adaptador multipuerto de aluminio con salida HDMI 4K, 3 puertos USB 3.0, lector SD/TF y puerto de carga Power Delivery 100W.", imagen: "imagenes/producto35.jpg" },
    { id: 36, nombre: "Webcam Logitech C920 HD Pro", marca: "Logitech", categoria: "accesorios", categoriaNombre: "Accesorios", precio: 75.00, stock: 14, descripcion: "Cámara web Full HD 1080p a 30fps con micrófonos estéreo duales, enfoque automático y corrección automática de luz.", imagen: "imagenes/producto36.jpg" },
    { id: 37, nombre: "Soporte Ergonómico para Laptop", marca: "Baseus", categoria: "accesorios", categoriaNombre: "Accesorios", precio: 25.00, stock: 35, descripcion: "Base de aluminio plegable y portátil con 6 niveles de inclinación para mejorar la postura cervical y ventilación pasiva.", imagen: "imagenes/producto37.jpg" },
    { id: 38, nombre: "Cargador Rápido GaN 65W", marca: "Anker", categoria: "accesorios", categoriaNombre: "Accesorios", precio: 40.00, stock: 21, descripcion: "Cargador compacto de alta eficiencia con tecnología nitruro de galio para cargar laptop, tablet y smartphone a la vez.", imagen: "imagenes/producto38.jpg" },
    { id: 39, nombre: "Teclado Inalámbrico Logitech K380", marca: "Logitech", categoria: "accesorios", categoriaNombre: "Accesorios", precio: 45.00, stock: 16, descripcion: "Teclado Bluetooth multidispositivo ultra delgado y silencioso compatible con Windows, Mac, iPad, iPhone y Android.", imagen: "imagenes/producto39.jpg" },
    { id: 40, nombre: "Mouse Pad Ergonómico XXL", marca: "Redragon", categoria: "accesorios", categoriaNombre: "Accesorios", precio: 18.00, stock: 32, descripcion: "Tapete extendido de escritorio de 90x40 cm con base antideslizante de goma natural, superficie impermeable y bordes cosidos.", imagen: "imagenes/producto40.jpg" },

    // GAMING (41 a 50)
    { id: 41, nombre: "Control Xbox Wireless Controller", marca: "Microsoft Xbox", categoria: "gaming", categoriaNombre: "Gaming", precio: 65.00, stock: 15, descripcion: "Mando ergonómico oficial inalámbrico con agarre texturizado, cruceta híbrida y compatibilidad con PC, Xbox y móviles.", imagen: "imagenes/producto41.jpg" },
    { id: 42, nombre: "Mouse Gamer Logitech G502 HERO", marca: "Logitech G", categoria: "gaming", categoriaNombre: "Gaming", precio: 50.00, stock: 20, descripcion: "Sensor óptico de 25,600 DPI con precisión milimétrica, 11 botones programables, rueda hiperrápida y pesas ajustables.", imagen: "imagenes/producto42.jpg" },
    { id: 43, nombre: "Audífonos Gamer Razer BlackShark V2", marca: "Razer", categoria: "gaming", categoriaNombre: "Gaming", precio: 85.00, stock: 14, descripcion: "Sonido espacial THX Spatial Audio, diafragmas de titanio TriForce de 50mm, micrófono cardioide HyperClear y almohadillas transpirables.", imagen: "imagenes/producto43.jpg" },
    { id: 44, nombre: "Teclado Gamer Corsair K55 RGB", marca: "Corsair", categoria: "gaming", categoriaNombre: "Gaming", precio: 60.00, stock: 11, descripcion: "Retroiluminación dinámica RGB de 3 zonas, 6 teclas macro dedicadas configurables con software iCUE y reposamuñecas extraíble.", imagen: "imagenes/producto44.jpg" },
    { id: 45, nombre: "Control DualSense PS5 Inalámbrico", marca: "Sony PlayStation", categoria: "gaming", categoriaNombre: "Gaming", precio: 70.00, stock: 18, descripcion: "Gatillos adaptativos con resistencia dinámica, retroalimentación háptica inmersiva, altavoz integrado y micrófono.", imagen: "imagenes/producto45.jpg" },
    { id: 46, nombre: "Silla Gamer Ergonómica Cougar", marca: "Cougar", categoria: "gaming", categoriaNombre: "Gaming", precio: 185.00, stock: 6, descripcion: "Estructura de acero reforzado, respaldo reclinable a 180 grados, reposabrazos 3D y cojines viscoelásticos lumbar y cervical.", imagen: "imagenes/producto46.jpg" },
    { id: 47, nombre: "Volante y Pedales Logitech G29", marca: "Logitech G", categoria: "gaming", categoriaNombre: "Gaming", precio: 260.00, stock: 4, descripcion: "Simulador de carreras profesional con Force Feedback de dos motores, levas de cambio de acero inoxidable y pedales no lineales.", imagen: "imagenes/producto47.jpg" },
    { id: 48, nombre: "Micrófono Gamer Razer Seiren Mini", marca: "Razer", categoria: "gaming", categoriaNombre: "Gaming", precio: 48.00, stock: 16, descripcion: "Micrófono condensador ultracompacto para streaming con cápsula de 14mm y patrón supercardioide que elimina ruidos de fondo.", imagen: "imagenes/producto48.jpg" },
    { id: 49, nombre: "Mouse Gamer Redragon Cobra M711", marca: "Redragon", categoria: "gaming", categoriaNombre: "Gaming", precio: 28.00, stock: 22, descripcion: "Sensor óptico de 10,000 DPI, iluminación RGB Chroma personalizable de 16.8 millones de colores y 7 botones programables.", imagen: "imagenes/producto49.jpg" },
    { id: 50, nombre: "Audífonos Gamer HyperX Cloud II", marca: "HyperX", categoria: "gaming", categoriaNombre: "Gaming", precio: 89.00, stock: 13, descripcion: "Sonido envolvente virtual 7.1 con caja de control de audio USB, diadema resistente de aluminio y almohadillas de espuma viscoelástica.", imagen: "imagenes/producto50.jpg" }
];

// ==========================================
// 2. OBTENER CARRITO DESDE LOCALSTORAGE
// ==========================================
function obtenerCarrito() {
    let carrito = localStorage.getItem("carrito");
    if (carrito) {
        try {
            return JSON.parse(carrito);
        } catch (e) {
            console.error("Error al parsear el carrito:", e);
            return [];
        }
    }
    return [];
}

// ==========================================
// 3. GUARDAR CARRITO EN LOCALSTORAGE
// ==========================================
function guardarCarrito(carrito) {
    localStorage.setItem("carrito", JSON.stringify(carrito));
}

// ==========================================
// 4. AGREGAR PRODUCTO AL CARRITO (CON CANTIDAD)
// ==========================================
function agregarCarrito(id, cantidad = 1) {
    id = parseInt(id);
    cantidad = parseInt(cantidad) || 1;
    if (cantidad < 1) cantidad = 1;

    let carrito = obtenerCarrito();
    let producto = productos.find(p => p.id === id);

    if (!producto) {
        console.warn("Producto no encontrado:", id);
        return;
    }

    let productoExistente = carrito.find(p => p.id === id);

    if (productoExistente) {
        if (productoExistente.cantidad + cantidad > producto.stock) {
            alert(`Solo hay ${producto.stock} unidades disponibles de ${producto.nombre}.`);
            productoExistente.cantidad = producto.stock;
        } else {
            productoExistente.cantidad += cantidad;
        }
    } else {
        if (cantidad > producto.stock) {
            cantidad = producto.stock;
        }
        carrito.push({
            id: producto.id,
            nombre: producto.nombre,
            marca: producto.marca,
            precio: producto.precio,
            categoria: producto.categoria,
            imagen: producto.imagen,
            cantidad: cantidad,
            stock: producto.stock
        });
    }

    guardarCarrito(carrito);
    actualizarContador();
    mostrarNotificacion(`${cantidad}x ${producto.nombre} agregado al carrito.`);
    alert(`${producto.nombre} fue agregado al carrito (${cantidad} unid.).`);
}

// ==========================================
// 5. ACTUALIZAR CONTADORES (HEADER)
// ==========================================
function actualizarContador() {
    let carrito = obtenerCarrito();
    let cantidadTotal = 0;

    carrito.forEach(producto => {
        cantidadTotal += producto.cantidad;
    });

    let contador = document.getElementById("contadorCarrito");
    if (contador) {
        contador.textContent = cantidadTotal;
        contador.style.transform = "scale(1.25)";
        setTimeout(() => {
            contador.style.transform = "scale(1)";
        }, 200);
    }
}

// ==========================================
// 6. MOSTRAR CARRITO (carrito.html)
// ==========================================
function mostrarCarrito() {
    let contenedor = document.getElementById("carritoContenido");
    if (!contenedor) {
        return;
    }

    let carrito = obtenerCarrito();
    contenedor.innerHTML = "";

    if (carrito.length === 0) {
        contenedor.innerHTML = `
            <div class="producto" style="padding: 40px; text-align: center;">
                <div style="font-size: 60px; margin-bottom: 15px;">🛒</div>
                <h2>Tu carrito está vacío</h2>
                <p style="color: #64748b; margin: 10px 0 25px;">No tienes productos agregados todavía. ¡Explora nuestro catálogo tecnológico de 50 productos!</p>
                <div>
                    <a href="productos.html" class="boton">
                        🛍️ Ver productos del catálogo
                    </a>
                </div>
            </div>
        `;
        actualizarTotal();
        let contenedorResumen = document.querySelector(".resumen");
        if (contenedorResumen) {
            contenedorResumen.style.display = "none";
        }
        return;
    }

    let contenedorResumen = document.querySelector(".resumen");
    if (contenedorResumen) {
        contenedorResumen.style.display = "flex";
    }

    let tablaHTML = `
        <div class="tabla-carrito-wrapper">
            <table class="tabla-carrito">
                <thead>
                    <tr>
                        <th>Producto</th>
                        <th>Marca</th>
                        <th>Precio</th>
                        <th style="text-align: center;">Cantidad</th>
                        <th>Subtotal</th>
                        <th style="text-align: center;">Acciones</th>
                    </tr>
                </thead>
                <tbody>
    `;

    carrito.forEach(producto => {
        let subtotal = producto.precio * producto.cantidad;
        let imgRuta = producto.imagen || `imagenes/producto${producto.id}.jpg`;
        let marcaTexto = producto.marca || "Cybertech";

        tablaHTML += `
            <tr>
                <td>
                    <div class="item-info">
                        <div class="item-miniatura">
                            <img src="${imgRuta}" alt="${producto.nombre}">
                        </div>
                        <div>
                            <div class="item-nombre">${producto.nombre}</div>
                            <div class="item-categoria">${producto.categoria ? producto.categoria.toUpperCase() : 'TECNOLOGÍA'}</div>
                        </div>
                    </div>
                </td>
                <td>
                    <span class="badge-marca-tabla">${marcaTexto}</span>
                </td>
                <td>
                    <strong>$${producto.precio.toFixed(2)}</strong>
                </td>
                <td style="text-align: center;">
                    <div class="cantidad-controles">
                        <button type="button" onclick="cambiarCantidad(${producto.id}, -1)" title="Disminuir cantidad">-</button>
                        <strong>${producto.cantidad}</strong>
                        <button type="button" onclick="cambiarCantidad(${producto.id}, 1)" title="Aumentar cantidad">+</button>
                    </div>
                </td>
                <td>
                    <strong style="color: var(--accent);">$${subtotal.toFixed(2)}</strong>
                </td>
                <td style="text-align: center;">
                    <button class="btn-eliminar" onclick="eliminarProducto(${producto.id})" title="Eliminar este producto">
                        🗑️ Eliminar
                    </button>
                </td>
            </tr>
        `;
    });

    tablaHTML += `
                </tbody>
            </table>
        </div>
    `;

    contenedor.innerHTML = tablaHTML;
    actualizarTotal();
}

// ==========================================
// 7. CAMBIAR CANTIDAD (+1 / -1)
// ==========================================
function cambiarCantidad(id, cambio) {
    id = parseInt(id);
    let carrito = obtenerCarrito();
    let producto = carrito.find(p => p.id === id);

    if (!producto) {
        return;
    }

    producto.cantidad += cambio;

    let prodOriginal = productos.find(p => p.id === id);
    let maxStock = prodOriginal ? prodOriginal.stock : 99;

    if (producto.cantidad > maxStock) {
        alert(`Disculpe, solo hay ${maxStock} unidades en inventario.`);
        producto.cantidad = maxStock;
    }

    if (producto.cantidad <= 0) {
        let confirmar = confirm("¿Deseas remover este producto del carrito?");
        if (confirmar) {
            carrito = carrito.filter(p => p.id !== id);
        } else {
            producto.cantidad = 1;
        }
    }

    guardarCarrito(carrito);
    mostrarCarrito();
    actualizarContador();
}

// ==========================================
// 8. ELIMINAR PRODUCTO
// ==========================================
function eliminarProducto(id) {
    id = parseInt(id);
    let confirmar = confirm("¿Desea eliminar este producto del carrito?");
    if (!confirmar) {
        return;
    }

    let carrito = obtenerCarrito();
    carrito = carrito.filter(producto => producto.id !== id);

    guardarCarrito(carrito);
    mostrarCarrito();
    actualizarContador();
    alert("Producto eliminado del carrito.");
}

// ==========================================
// 9. VACIAR CARRITO
// ==========================================
function vaciarCarrito() {
    let carrito = obtenerCarrito();
    if (carrito.length === 0) {
        alert("El carrito ya está vacío.");
        return;
    }

    let confirmar = confirm("¿Está seguro de que desea vaciar todo el carrito?");
    if (confirmar) {
        localStorage.removeItem("carrito");
        mostrarCarrito();
        actualizarContador();
        alert("El carrito ha sido vaciado.");
    }
}

// ==========================================
// 10. ACTUALIZAR TOTAL
// ==========================================
function actualizarTotal() {
    let total = calcularTotal();
    let elemento = document.getElementById("totalCarrito");
    if (elemento) {
        elemento.textContent = total.toFixed(2);
    }
}

// ==========================================
// 11. CALCULAR TOTAL GENERAL
// ==========================================
function calcularTotal() {
    let carrito = obtenerCarrito();
    let total = 0;
    carrito.forEach(producto => {
        total += producto.precio * producto.cantidad;
    });
    return total;
}

// ==========================================
// 12. BUSCADOR DE PRODUCTOS (productos.html)
// ==========================================
function filtrarProductos() {
    let input = document.getElementById("buscador");
    if (!input) return;

    let texto = input.value.toLowerCase().trim();
    let productosHTML = document.querySelectorAll("#listaProductos .producto, .productos .producto");
    let btnLimpiar = document.querySelector(".btn-limpiar");
    let visibles = 0;

    if (btnLimpiar) {
        btnLimpiar.style.display = texto.length > 0 ? "block" : "none";
    }

    // Al escribir, desmarcar el filtro rígido para que busque en todo
    let botonesFiltro = document.querySelectorAll(".sidebar-categorias .cat-btn, .filtros button");
    if (texto.length > 0) {
        botonesFiltro.forEach(btn => btn.classList.remove("activo"));
    }

    productosHTML.forEach(producto => {
        let nombre = (producto.getAttribute("data-nombre") || "").toLowerCase();
        let categoria = (producto.getAttribute("data-categoria") || "").toLowerCase();
        let marca = (producto.getAttribute("data-marca") || "").toLowerCase();

        if (nombre.includes(texto) || categoria.includes(texto) || marca.includes(texto)) {
            producto.style.display = "flex";
            visibles++;
        } else {
            producto.style.display = "none";
        }
    });

    let contadorResultados = document.getElementById("contadorResultados");
    if (contadorResultados) {
        contadorResultados.textContent = `Mostrando ${visibles} de ${productosHTML.length} productos`;
    }
}

// ==========================================
// 13. LIMPIAR BUSCADOR
// ==========================================
function limpiarBuscador() {
    let input = document.getElementById("buscador");
    if (input) {
        input.value = "";
        filtrarProductos();
        input.focus();
    }
}

// ==========================================
// 14. FILTRAR POR CATEGORÍA (SIDEBAR VERTICAL)
// ==========================================
function filtrarCategoria(categoria) {
    let productosHTML = document.querySelectorAll("#listaProductos .producto, .productos .producto");
    let botonesFiltro = document.querySelectorAll(".sidebar-categorias .cat-btn, .filtros button");
    let visibles = 0;

    botonesFiltro.forEach(boton => {
        let onclickAttr = boton.getAttribute("onclick") || "";
        if (onclickAttr.includes(`'${categoria}'`)) {
            boton.classList.add("activo");
        } else {
            boton.classList.remove("activo");
        }
    });

    let inputBuscador = document.getElementById("buscador");
    if (inputBuscador) {
        inputBuscador.value = "";
        let btnLimpiar = document.querySelector(".btn-limpiar");
        if (btnLimpiar) btnLimpiar.style.display = "none";
    }

    productosHTML.forEach(producto => {
        let categoriaProducto = (producto.getAttribute("data-categoria") || "").toLowerCase();
        if (categoria === "todos" || categoriaProducto === categoria.toLowerCase()) {
            producto.style.display = "flex";
            visibles++;
        } else {
            producto.style.display = "none";
        }
    });

    let contadorResultados = document.getElementById("contadorResultados");
    if (contadorResultados) {
        contadorResultados.textContent = `Mostrando ${visibles} de ${productosHTML.length} productos`;
    }
}

// ==========================================
// 15. MODAL DETALLE DE PRODUCTO
// ==========================================
function abrirModalProducto(id) {
    id = parseInt(id);
    let p = productos.find(item => item.id === id);
    if (!p) return;

    let modal = document.getElementById("modalProducto");
    if (!modal) {
        modal = document.createElement("div");
        modal.id = "modalProducto";
        modal.className = "modal-overlay";
        document.body.appendChild(modal);
    }

    let esFav = esFavorito(p.id);

    modal.innerHTML = `
        <div class="modal-card">
            <button class="modal-close" onclick="cerrarModalProducto()" title="Cerrar ventana">&times;</button>
            <div class="modal-grid">
                <div class="modal-img-col">
                    <img src="${p.imagen}" alt="${p.nombre}">
                    <span class="badge-stock ${p.stock <= 7 ? 'stock-bajo' : ''}">
                        🟢 En stock: <strong>${p.stock} unidades disponibles</strong>
                    </span>
                </div>
                <div class="modal-info-col">
                    <div class="modal-badges">
                        <span class="badge-cat">${p.categoriaNombre.toUpperCase()}</span>
                        <span class="badge-marca">Marca: ${p.marca}</span>
                    </div>
                    <h2>${p.nombre}</h2>
                    <div class="modal-precio">
                        $${p.precio.toFixed(2)} <small>B/. ${p.precio.toFixed(2)}</small>
                    </div>
                    <div class="modal-descripcion-box">
                        <h4>Descripción y Especificaciones:</h4>
                        <p>${p.descripcion}</p>
                    </div>

                    <div class="modal-selector-box">
                        <label>Seleccionar Cantidad:</label>
                        <div class="cantidad-picker">
                            <button type="button" onclick="ajustarCantidadModal(-1)">-</button>
                            <input type="number" id="cantidadModal" value="1" min="1" max="${p.stock}" readonly>
                            <button type="button" onclick="ajustarCantidadModal(1)">+</button>
                        </div>
                        <span class="modal-stock-info">Máximo disponible: ${p.stock} unidades</span>
                    </div>

                    <div class="modal-acciones">
                        <button type="button" class="boton boton-success" onclick="agregarDesdeModal(${p.id})">
                            🛒 Agregar al Carrito
                        </button>
                        <button type="button" class="boton-fav-modal ${esFav ? 'activo' : ''}" id="btnFavModal" onclick="toggleFavoritoModal(${p.id})">
                            ${esFav ? '❤️ En Favoritos' : '🤍 Agregar a Favoritos'}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;

    modal.classList.add("abierto");
    document.body.style.overflow = "hidden";
}

function cerrarModalProducto() {
    let modal = document.getElementById("modalProducto");
    if (modal) {
        modal.classList.remove("abierto");
    }
    document.body.style.overflow = "auto";
}

function ajustarCantidadModal(delta) {
    let input = document.getElementById("cantidadModal");
    if (!input) return;
    let actual = parseInt(input.value) || 1;
    let max = parseInt(input.getAttribute("max")) || 99;
    let nuevo = actual + delta;
    if (nuevo < 1) nuevo = 1;
    if (nuevo > max) nuevo = max;
    input.value = nuevo;
}

function agregarDesdeModal(id) {
    let input = document.getElementById("cantidadModal");
    let qty = input ? parseInt(input.value) || 1 : 1;
    agregarCarrito(id, qty);
    cerrarModalProducto();
}

function toggleFavoritoModal(id) {
    toggleFavorito(id);
    let btn = document.getElementById("btnFavModal");
    if (btn) {
        let esFav = esFavorito(id);
        if (esFav) {
            btn.classList.add("activo");
            btn.innerHTML = "❤️ En Favoritos";
        } else {
            btn.classList.remove("activo");
            btn.innerHTML = "🤍 Agregar a Favoritos";
        }
    }
}

// Cerrar modal al hacer clic en el fondo oscuro o presionar Escape
window.addEventListener("click", function(e) {
    let modal = document.getElementById("modalProducto");
    if (modal && e.target === modal) {
        cerrarModalProducto();
    }
});

window.addEventListener("keydown", function(e) {
    if (e.key === "Escape") {
        cerrarModalProducto();
    }
});

// ==========================================
// 16. SISTEMA DE FAVORITOS (LOCALSTORAGE)
// ==========================================
function obtenerFavoritos() {
    let favs = localStorage.getItem("cybertech_favoritos");
    if (favs) {
        try {
            return JSON.parse(favs);
        } catch (e) {
            return [];
        }
    }
    return [];
}

function guardarFavoritos(favs) {
    localStorage.setItem("cybertech_favoritos", JSON.stringify(favs));
}

function esFavorito(id) {
    id = parseInt(id);
    let favs = obtenerFavoritos();
    return favs.includes(id);
}

function toggleFavorito(id) {
    id = parseInt(id);
    let favs = obtenerFavoritos();
    let p = productos.find(item => item.id === id);
    let nombre = p ? p.nombre : "Producto";

    if (favs.includes(id)) {
        favs = favs.filter(favId => favId !== id);
        mostrarNotificacion(`"${nombre}" se eliminó de tus favoritos.`);
    } else {
        favs.push(id);
        mostrarNotificacion(`❤️ "${nombre}" agregado a tus favoritos.`);
    }

    guardarFavoritos(favs);
    actualizarContadorFavoritos();
    actualizarIconosFavoritos();

    // Si estamos en la página favoritos.html, refrescar la lista
    if (window.location.pathname.includes("favoritos.html") || document.getElementById("favoritosContenido")) {
        mostrarFavoritos();
    }
}

function actualizarContadorFavoritos() {
    let favs = obtenerFavoritos();
    let contador = document.getElementById("contadorFavoritos");
    if (contador) {
        contador.textContent = favs.length;
    }
}

function actualizarIconosFavoritos() {
    let favs = obtenerFavoritos();
    let btns = document.querySelectorAll(".btn-card-fav");
    btns.forEach(btn => {
        let id = parseInt(btn.getAttribute("data-id"));
        if (favs.includes(id)) {
            btn.classList.add("activo");
            btn.setAttribute("title", "Quitar de favoritos");
            btn.innerHTML = "❤️";
        } else {
            btn.classList.remove("activo");
            btn.setAttribute("title", "Agregar a favoritos");
            btn.innerHTML = "🤍";
        }
    });
}

function vaciarFavoritos() {
    let favs = obtenerFavoritos();
    if (favs.length === 0) {
        alert("Tu lista de favoritos ya está vacía.");
        return;
    }

    let confirmar = confirm("¿Deseas vaciar toda tu lista de favoritos?");
    if (confirmar) {
        localStorage.removeItem("cybertech_favoritos");
        actualizarContadorFavoritos();
        mostrarFavoritos();
        alert("Lista de favoritos vaciada.");
    }
}

// Renderizar la página favoritos.html
function mostrarFavoritos() {
    let contenedor = document.getElementById("favoritosContenido");
    if (!contenedor) return;

    let favs = obtenerFavoritos();
    contenedor.innerHTML = "";

    if (favs.length === 0) {
        contenedor.innerHTML = `
            <div class="producto" style="padding: 50px 20px; text-align: center; max-width: 600px; margin: 0 auto;">
                <div style="font-size: 60px; margin-bottom: 15px;">❤️</div>
                <h2>Aún no tienes productos favoritos</h2>
                <p style="color: #64748b; margin: 10px 0 25px;">Marca con el corazón los productos que más te gusten para guardarlos y consultarlos cuando desees.</p>
                <a href="productos.html" class="boton">
                    🛍️ Explorar los 50 productos del catálogo
                </a>
            </div>
        `;
        let resumenFav = document.getElementById("favoritosAcciones");
        if (resumenFav) resumenFav.style.display = "none";
        return;
    }

    let resumenFav = document.getElementById("favoritosAcciones");
    if (resumenFav) resumenFav.style.display = "flex";

    let favProds = productos.filter(p => favs.includes(p.id));

    let html = `<div class="productos">`;
    favProds.forEach(p => {
        html += `
            <div class="producto" data-categoria="${p.categoria}" data-nombre="${p.nombre}">
                <button class="btn-card-fav activo" data-id="${p.id}" onclick="toggleFavorito(${p.id})" title="Quitar de favoritos">❤️</button>
                <span class="tag-categoria">${p.categoriaNombre}</span>
                <span class="tag-marca-card">${p.marca}</span>
                <div class="imagen-producto" onclick="abrirModalProducto(${p.id})" style="cursor: pointer;">
                    <img src="${p.imagen}" alt="${p.nombre}">
                </div>
                <h3 onclick="abrirModalProducto(${p.id})" style="cursor: pointer;">${p.nombre}</h3>
                <div class="disponibilidad-box">
                    🟢 Disponibles: <strong>${p.stock} unidades</strong>
                </div>
                <p>${p.descripcion}</p>
                <div class="producto-precio-box">
                    <strong>$${p.precio.toFixed(2)} <span>B/. ${p.precio.toFixed(2)}</span></strong>
                    <div style="display: flex; gap: 8px;">
                        <button onclick="agregarCarrito(${p.id}, 1)" style="flex: 1;">
                            🛒 Agregar al Carrito
                        </button>
                        <button onclick="abrirModalProducto(${p.id})" class="boton-secundario" style="padding: 10px 14px;" title="Ver detalles completos">
                            👁️
                        </button>
                    </div>
                </div>
            </div>
        `;
    });
    html += `</div>`;
    contenedor.innerHTML = html;
}

// ==========================================
// 17. CONTROL DEL SELECTOR RÁPIDO EN CARDS
// ==========================================
function cambiarQtyCard(id, delta) {
    let input = document.getElementById(`qtyCard_${id}`);
    if (!input) return;
    let actual = parseInt(input.value) || 1;
    let max = parseInt(input.getAttribute("max")) || 99;
    let nuevo = actual + delta;
    if (nuevo < 1) nuevo = 1;
    if (nuevo > max) nuevo = max;
    input.value = nuevo;
}

function agregarDesdeCard(id) {
    let input = document.getElementById(`qtyCard_${id}`);
    let qty = input ? parseInt(input.value) || 1 : 1;
    agregarCarrito(id, qty);
}

// ==========================================
// 18. PROCESO DE COMPRA (contacto.html)
// ==========================================
function configurarFormulario() {
    let formulario = document.getElementById("formularioCompra");
    if (!formulario) {
        return;
    }

    actualizarResumenCheckout();

    formulario.addEventListener("submit", function(event) {
        event.preventDefault();

        let carrito = obtenerCarrito();
        if (carrito.length === 0) {
            alert("⚠️ No puede realizar una compra porque el carrito está vacío.\nPor favor agregue productos desde el catálogo.");
            window.location.href = "productos.html";
            return;
        }

        let nombre = document.getElementById("nombre").value.trim();
        let cedula = document.getElementById("cedula") ? document.getElementById("cedula").value.trim() : "N/D";
        let correo = document.getElementById("correo").value.trim();
        let telefono = document.getElementById("telefono").value.trim();
        let direccion = document.getElementById("direccion").value.trim();
        let metodo = document.getElementById("metodo").value;
        let entrega = document.getElementById("entrega") ? document.getElementById("entrega").value : "Envío a domicilio";

        let totalCompra = calcularTotal();
        let ordenNumero = "CYBER-" + Math.floor(100000 + Math.random() * 900000);
        let fechaActual = new Date().toLocaleDateString("es-PA", {
            year: "numeric",
            month: "long",
            day: "numeric",
            hour: "2-digit",
            minute: "2-digit"
        });

        let mensaje = document.getElementById("mensajeCompra");
        if (mensaje) {
            mensaje.innerHTML = `
                <div class="confirmacion-tarjeta">
                    <div style="font-size: 55px; margin-bottom: 10px;">🎉</div>
                    <h2>¡Compra Confirmada Exitosamente!</h2>
                    <p style="font-size: 16px; color: #475569;">
                        Gracias por tu compra en <strong>Cybertech</strong>, <strong>${nombre}</strong>.
                    </p>
                    <div class="confirmacion-datos">
                        <p><strong>N° de Pedido:</strong> <span style="color: var(--accent); font-weight: 800;">#${ordenNumero}</span></p>
                        <p><strong>Fecha y hora:</strong> ${fechaActual}</p>
                        <p><strong>Cédula / ID:</strong> ${cedula}</p>
                        <p><strong>Correo electrónico:</strong> ${correo}</p>
                        <p><strong>Teléfono de contacto:</strong> ${telefono}</p>
                        <p><strong>Dirección de entrega:</strong> ${direccion}</p>
                        <p><strong>Tipo de entrega:</strong> ${entrega}</p>
                        <p><strong>Método de pago:</strong> ${metodo}</p>
                        <hr style="margin: 12px 0; border: none; border-top: 1px dashed #cbd5e1;">
                        <p style="font-size: 18px; color: var(--primary);">
                            <strong>Total pagado:</strong> <span style="color: var(--accent); font-weight: 800;">$${totalCompra.toFixed(2)} Balboas / USD</span>
                        </p>
                    </div>
                    <p style="font-size: 13px; color: #64748b; margin-bottom: 20px;">
                        Hemos enviado el comprobante de simulación a <em>${correo}</em>. En breve nuestro equipo coordinará la entrega en Panamá.
                    </p>
                    <div style="display: flex; gap: 12px; justify-content: center; flex-wrap: wrap;">
                        <button onclick="window.print()" class="boton boton-outline">
                            🖨️ Imprimir Comprobante
                        </button>
                        <a href="index.html" class="boton">
                            🏠 Volver al Inicio
                        </a>
                    </div>
                </div>
            `;
            mensaje.scrollIntoView({ behavior: "smooth" });
        }

        localStorage.removeItem("carrito");
        actualizarContador();
        formulario.reset();
        actualizarResumenCheckout();
    });
}

// ==========================================
// 19. RESUMEN LATERAL EN CHECKOUT
// ==========================================
function actualizarResumenCheckout() {
    let previewContenedor = document.getElementById("checkoutItemsPreview");
    let totalSpan = document.getElementById("checkoutTotal");
    let subtotalSpan = document.getElementById("checkoutSubtotal");

    if (!previewContenedor) return;

    let carrito = obtenerCarrito();
    let total = calcularTotal();

    if (carrito.length === 0) {
        previewContenedor.innerHTML = `<p style="font-size: 13px; color: #94a3b8; text-align: center; padding: 15px 0;">El carrito está vacío.</p>`;
    } else {
        let html = "";
        carrito.forEach(p => {
            html += `
                <div class="checkout-item-mini">
                    <span>${p.nombre} (x${p.cantidad})</span>
                    <strong>$${(p.precio * p.cantidad).toFixed(2)}</strong>
                </div>
            `;
        });
        previewContenedor.innerHTML = html;
    }

    if (subtotalSpan) subtotalSpan.textContent = `$${total.toFixed(2)}`;
    if (totalSpan) totalSpan.textContent = `$${total.toFixed(2)}`;
}

// ==========================================
// 20. NOTIFICACIÓN VISUAL TOAST
// ==========================================
function mostrarNotificacion(mensaje) {
    let toast = document.getElementById("cyberToast");
    if (!toast) {
        toast = document.createElement("div");
        toast.id = "cyberToast";
        toast.className = "toast-notificacion";
        document.body.appendChild(toast);
    }

    toast.innerHTML = `<span>🛒</span> <span>${mensaje}</span>`;
    toast.classList.add("mostrar");

    clearTimeout(toast._timeout);
    toast._timeout = setTimeout(() => {
        toast.classList.remove("mostrar");
    }, 2800);
}

// ==========================================
// 21. CONTROL DEL MENÚ MÓVIL
// ==========================================
function toggleMenu() {
    let nav = document.getElementById("menuNav") || document.querySelector("header nav");
    if (nav) {
        nav.classList.toggle("nav-abierto");
    }
}

// ==========================================
// 22. DETECTAR PARÁMETROS DE URL (ej. ?cat=gaming)
// ==========================================
function verificarParametrosURL() {
    let urlParams = new URLSearchParams(window.location.search);
    let categoria = urlParams.get("cat");
    if (categoria) {
        filtrarCategoria(categoria);
    }
}

// ==========================================
// 23. INICIALIZACIÓN GLOBAL AL CARGAR EL DOM
// ==========================================
document.addEventListener("DOMContentLoaded", function() {
    actualizarContador();
    actualizarContadorFavoritos();
    mostrarCarrito();
    mostrarFavoritos();
    configurarFormulario();
    verificarParametrosURL();
    actualizarIconosFavoritos();
});
