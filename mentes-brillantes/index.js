/**
 * ============================================
 * INDEX.JS - PÁGINA DE INICIO
 * Sistema de Control de Asistencia - Mentes Brillantes
 * ============================================
 */

// ============================================
// CONSTANTES Y CONFIGURACIÓN
// ============================================
// Configuraciones de animaciones y tiempos del sistema
const CONFIG = {
    animationDuration: 300,        // Duración de animaciones en milisegundos
    statsAnimationSpeed: 50,       // Velocidad de animación de contadores
    navigationDelay: 500           // Delay antes de navegar a otra página
};

// ============================================
// INICIALIZACIÓN DEL SISTEMA
// ============================================
// Se ejecuta cuando el DOM está completamente cargado
document.addEventListener('DOMContentLoaded', () => {
    // Verifica si existe una sesión de usuario guardada
    verificarSesionActiva();
    
    // Habilita el scroll suave entre secciones
    configurarNavegacionSuave();
    
    // Asigna eventos a los botones de la página
    configurarBotones();
    
    // Inicia las animaciones de números en las estadísticas
    animarEstadisticas();
    
    // Configura el menú de navegación para destacar sección actual
    configurarNavMenu();
});

// ============================================
// GESTIÓN DE SESIÓN DE USUARIO
// ============================================
/**
 * Verifica si existe una sesión activa en localStorage
 * Si encuentra sesión, modifica el botón de ingreso
 */
function verificarSesionActiva() {
    try {
        // Intenta obtener datos de sesión del almacenamiento local
        const sesion = localStorage.getItem('usuarioActivo');
        
        // Si existe sesión activa
        if (sesion) {
            const usuario = JSON.parse(sesion);
            // Muestra opción personalizada en el botón
            mostrarNotificacionSesion(usuario);
        }
    } catch (error) {
        // Si hay error al leer la sesión, la elimina por seguridad
        localStorage.removeItem('usuarioActivo');
    }
}

/**
 * Personaliza el botón de ingreso cuando hay sesión activa
 * Cambia el texto y color del botón principal
 */
function mostrarNotificacionSesion(usuario) {
    const btnIngresar = document.getElementById('btnIngresar');
    
    if (btnIngresar) {
        // Cambia el texto para mostrar el usuario activo
        btnIngresar.textContent = `Continuar como ${usuario.usuario}`;
        // Cambia el color del botón
        btnIngresar.style.background = 'var(--color-secondary)';
    }
}

// ============================================
// CONFIGURACIÓN DE BOTONES Y EVENTOS
// ============================================
/**
 * Asigna eventos de click a todos los botones de navegación
 */
function configurarBotones() {
    // Botón "Ingresar al Sistema" en la barra de navegación
    const btnIngresar = document.getElementById('btnIngresar');
    if (btnIngresar) {
        btnIngresar.addEventListener('click', irALogin);
    }
    
    // Botón "Comenzar Ahora" en la sección hero
    const btnComenzar = document.getElementById('btnComenzar');
    if (btnComenzar) {
        btnComenzar.addEventListener('click', irALogin);
    }
    
    // Botón "Ver Demo" para mostrar credenciales de prueba
    const btnDemo = document.getElementById('btnDemo');
    if (btnDemo) {
        btnDemo.addEventListener('click', mostrarDemo);
    }
    
    // Link de Demo en el pie de página
    const linkDemo = document.getElementById('linkDemo');
    if (linkDemo) {
        linkDemo.addEventListener('click', (e) => {
            e.preventDefault();
            mostrarDemo();
        });
    }
}

/**
 * Redirige al login o menú admin según si hay sesión activa
 * Incluye animación de transición suave
 */
function irALogin() {
    // Aplica animación de fade out a la página actual
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.3s';
    
    // Espera a que termine la animación antes de navegar
    setTimeout(() => {
        // Verifica si existe sesión guardada
        const sesion = localStorage.getItem('usuarioActivo');
        
        if (sesion) {
            // Si hay sesión activa, va directo al menú de administración
            window.location.href = 'pages/menu-admin/menu-admin.html';
        } else {
            // Si no hay sesión, va a la página de login
            window.location.href = 'pages/login/login.html';
        }
    }, CONFIG.navigationDelay);
}

/**
 * Muestra un diálogo con las credenciales de prueba del sistema
 * Incluye información de usuarios demo para cada rol
 */
function mostrarDemo() {
    const mensaje = `
🎯 DEMO DEL SISTEMA

Credenciales de prueba:

👤 Administrador:
   Usuario: admin
   Contraseña: 1234

🚪 Portería:
   Usuario: porteria
   Contraseña: 1234

👨‍🏫 Docente:
   Usuario: docente1
   Contraseña: 1234

📋 Funcionalidades disponibles:
• Control de asistencia
• Gestión de estudiantes por grado
• Registro de entradas y salidas
• Reportes de asistencia
• Gestión de personas autorizadas

¿Deseas iniciar sesión ahora?
    `;
    
    // Si el usuario confirma, redirige al login
    if (confirm(mensaje.trim())) {
        irALogin();
    }
}

// ============================================
// SISTEMA DE NAVEGACIÓN SUAVE
// ============================================
/**
 * Configura el scroll suave al hacer click en links internos (#)
 * Actualiza la clase 'active' del menú según la sección
 */
function configurarNavegacionSuave() {
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            
            // Solo procesa links que apuntan a secciones internas
            if (href && href.startsWith('#')) {
                e.preventDefault();
                
                // Extrae el ID de la sección destino
                const targetId = href.substring(1);
                const targetElement = document.getElementById(targetId);
                
                if (targetElement) {
                    // Actualiza el estado visual del menú
                    navLinks.forEach(l => l.classList.remove('active'));
                    link.classList.add('active');
                    
                    // Realiza scroll suave hasta la sección
                    targetElement.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });
}

/**
 * Detecta la sección visible y actualiza el menú al hacer scroll
 * Marca como 'active' el link correspondiente a la sección actual
 */
function configurarNavMenu() {
    // Obtiene todas las secciones y links del menú
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Detecta qué sección está visible mientras se hace scroll
    window.addEventListener('scroll', () => {
        let current = '';
        
        // Recorre cada sección para determinar cuál está en viewport
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            // Si la sección está en el área visible (con offset de 200px)
            if (window.pageYOffset >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });
        
        // Actualiza el estado 'active' del menú
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
}

// ============================================
// ANIMACIONES DE ESTADÍSTICAS
// ============================================
/**
 * Inicia la animación de contadores para las estadísticas
 * Anima los números desde 0 hasta el valor final
 */
function animarEstadisticas() {
    // Define los valores objetivo de cada estadística
    const stats = [
        { id: 'statEstudiantes', target: 75 },         // Total de estudiantes
        { id: 'statGrados', target: 4 },               // Cantidad de grados
        { id: 'statRegistros', target: 250, suffix: '+' }  // Registros con símbolo +
    ];
    
    // Inicia la animación para cada estadística
    stats.forEach(stat => {
        const element = document.getElementById(stat.id);
        if (element) {
            animarContador(element, 0, stat.target, stat.suffix || '');
        }
    });
}

/**
 * Anima un número desde start hasta end incrementalmente
 * Crea efecto de contador que sube progresivamente
 */
function animarContador(element, start, end, suffix = '') {
    let current = start;
    // Calcula el incremento para llegar al final en ~2 segundos
    const increment = end / (2000 / CONFIG.statsAnimationSpeed);
    
    // Intervalo que actualiza el número gradualmente
    const timer = setInterval(() => {
        current += increment;
        
        if (current >= end) {
            // Cuando alcanza el objetivo, muestra el valor final exacto
            element.textContent = end + suffix;
            clearInterval(timer);
        } else {
            // Mientras sube, muestra el valor redondeado
            element.textContent = Math.floor(current) + suffix;
        }
    }, CONFIG.statsAnimationSpeed);
}

// ============================================
// EFECTOS VISUALES Y PARALLAX
// ============================================
/**
 * Crea efecto parallax en las decoraciones (nubes)
 * Mueve elementos a diferentes velocidades según el scroll
 */
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    
    // Obtiene las nubes decorativas
    const nube1 = document.querySelector('.nube1');
    const nube2 = document.querySelector('.nube2');
    const nube3 = document.querySelector('.nube3');
    
    // Mueve cada nube a diferente velocidad para efecto de profundidad
    if (nube1) nube1.style.transform = `translateX(${scrolled * 0.1}px)`;
    if (nube2) nube2.style.transform = `translateX(${-scrolled * 0.15}px)`;
    if (nube3) nube3.style.transform = `translateX(${scrolled * 0.05}px)`;
});

// ============================================
// ANIMACIONES AL ENTRAR EN VIEWPORT
// ============================================
// Configuración del observador de intersección
// Define cuándo se considera que un elemento es "visible"
const observerOptions = {
    threshold: 0.1,                    // Se activa cuando 10% del elemento es visible
    rootMargin: '0px 0px -50px 0px'   // Offset de 50px desde el bottom
};

// Crea observador para detectar cuando elementos entran en viewport
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            // Cuando el elemento es visible, lo anima
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

/**
 * Configura animación de entrada para las tarjetas de características
 * Cada tarjeta aparece con un pequeño delay escalonado
 */
document.addEventListener('DOMContentLoaded', () => {
    const cards = document.querySelectorAll('.feature-card');
    
    cards.forEach((card, index) => {
        // Estado inicial: invisible y desplazada hacia abajo
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        // Delay escalonado para efecto cascada (0.1s entre cada tarjeta)
        card.style.transition = `all 0.6s ease ${index * 0.1}s`;
        // Inicia observación para animar cuando sea visible
        observer.observe(card);
    });
});

// ============================================
// FUNCIONES AUXILIARES GLOBALES
// ============================================
/**
 * Limpia todos los datos de sesión almacenados
 * Útil para resetear el sistema o cerrar sesión completamente
 */
window.limpiarSesion = () => {
    localStorage.clear();
    location.reload();
};

/**
 * Función auxiliar accesible globalmente
 * Puede ser llamada desde otros scripts o herramientas de desarrollo
 */
window.infoSistema = () => {
    // Esta función podría expandirse para mostrar información del sistema
    // Por ahora está disponible pero sin salida a consola
};

// ============================================
// MANEJO DE ERRORES GLOBAL
// ============================================
// Captura errores no manejados en toda la aplicación
window.addEventListener('error', (e) => {
    // Aquí podrías enviar errores a un servicio de logging
    // Por ahora solo los captura para evitar que rompan la app
});