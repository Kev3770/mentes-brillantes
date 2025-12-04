// ============================================
// MENTES BRILLANTES - SISTEMA DE LOGIN
// Archivo: login.js
// ============================================

// ============================================
// CREDENCIALES DE PRUEBA (TEMPORAL)
// TODO: Reemplazar con llamada a API/Backend real
// ============================================
const USUARIOS_VALIDOS = [
    { usuario: 'admin', password: '1234', rol: 'administrador' },
    { usuario: 'porteria', password: '1234', rol: 'operador' },
    { usuario: 'docente1', password: '1234', rol: 'docente' }
];

// ============================================
// FUNCIONES AUXILIARES
// ============================================

/**
 * Muestra un mensaje de error al usuario
 * @param {string} mensaje - Mensaje a mostrar
 */
function mostrarError(mensaje) {
    const errorDiv = document.getElementById('errorMessage');
    const errorText = document.getElementById('errorText');
    
    if (errorText) {
        errorText.textContent = mensaje;
    } else {
        errorDiv.innerHTML = `<i class="fas fa-exclamation-circle"></i><span>${mensaje}</span>`;
    }
    
    errorDiv.classList.add('show');
    
    // Ocultar después de 5 segundos
    setTimeout(() => {
        errorDiv.classList.remove('show');
    }, 5000);
}

/**
 * Muestra el indicador de carga
 * @param {string} mensaje - Mensaje a mostrar
 */
function mostrarCarga(mensaje) {
    const loadingDiv = document.getElementById('loading');
    loadingDiv.innerHTML = `<i class="fas fa-spinner"></i><span>${mensaje}</span>`;
    loadingDiv.classList.add('show');
}

/**
 * Oculta el indicador de carga
 */
function ocultarCarga() {
    const loadingDiv = document.getElementById('loading');
    loadingDiv.classList.remove('show');
}

/**
 * Validar credenciales
 * Busca en el array de usuarios válidos si existe coincidencia
 * @param {string} usuario - Nombre de usuario
 * @param {string} password - Contraseña
 * @returns {Object|null} - Objeto usuario si es válido, null si no
 */
function validarCredenciales(usuario, password) {
    // Buscar en USUARIOS_VALIDOS si existe un usuario con esas credenciales
    const usuarioEncontrado = USUARIOS_VALIDOS.find(u => 
        u.usuario === usuario && u.password === password
    );
    
    // Retornar el objeto usuario si es válido, o null si no es válido
    return usuarioEncontrado || null;
}

/**
 * Guardar sesión en localStorage
 * @param {Object} usuario - Objeto con datos del usuario
 */
function guardarSesion(usuario) {
    // Crear objeto de sesión con toda la información necesaria
    const sesion = {
        usuario: usuario.usuario,
        rol: usuario.rol,
        timestamp: new Date().toISOString(),
        fechaLogin: new Date().toLocaleString('es-CO')
    };
    
    // Guardar como string JSON en localStorage
    localStorage.setItem('usuarioActivo', JSON.stringify(sesion));
    
    // También guardamos por separado para acceso rápido
    localStorage.setItem('rol', usuario.rol);
    localStorage.setItem('usuario', usuario.usuario);
    
    console.log('✅ Sesión guardada:', sesion);
}

/**
 * Redirigir según el rol del usuario
 * @param {string} rol - Rol del usuario (administrador, operador, docente)
 */
function redirigirSegunRol(rol) {
    let rutaDestino = '';
    
    switch(rol) {
        case 'administrador':
            rutaDestino = '../menu-admin/menu-admin.html';
            console.log('🔵 Redirigiendo a: Menú Administrador');
            break;
            
        case 'operador':
            rutaDestino = '../menu-porteria/menu-porteria.html';
            console.log('🟢 Redirigiendo a: Menú Portería');
            break;
            
        case 'docente':
            rutaDestino = '../menu-docente/menu-docente.html';
            console.log('🟡 Redirigiendo a: Menú Docente');
            break;
            
        default:
            console.error('❌ Rol no reconocido:', rol);
            mostrarError('Error: Rol de usuario no válido');
            return;
    }
    
    // Redirigir a la ruta correspondiente
    window.location.href = rutaDestino;
}

// ============================================
// MANEJO DEL FORMULARIO
// ============================================

document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault(); // Prevenir envío tradicional del form
    
    // Obtener valores del formulario
    const usuario = document.getElementById('usuario').value.trim();
    const password = document.getElementById('password').value;
    
    // Validaciones básicas
    
    // 1. Verificar que usuario no esté vacío
    if (!usuario) {
        mostrarError('Por favor ingrese su usuario');
        document.getElementById('usuario').focus();
        return;
    }
    
    // 2. Verificar que password no esté vacío
    if (!password) {
        mostrarError('Por favor ingrese su contraseña');
        document.getElementById('password').focus();
        return;
    }
    
    // 3. Validación de longitud mínima
    if (password.length < 4) {
        mostrarError('La contraseña debe tener al menos 4 caracteres');
        return;
    }
    
    // Validar credenciales
    const usuarioValido = validarCredenciales(usuario, password);
    
    if (usuarioValido) {
        // ===== CREDENCIALES CORRECTAS =====
        
        // Guardar sesión en localStorage
        guardarSesion(usuarioValido);
        
        // Mostrar indicador de carga
        mostrarCarga(`Bienvenido ${usuarioValido.usuario}...`);
        
        const btnLogin = document.getElementById('btnLogin');
        btnLogin.disabled = true;
        btnLogin.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Ingresando...';
        
        // Simular pequeño delay (como si consultara servidor)
        setTimeout(() => {
            redirigirSegunRol(usuarioValido.rol);
        }, 800);
        
    } else {
        // ===== CREDENCIALES INCORRECTAS =====
        
        // Mostrar mensaje de error
        mostrarError('Usuario o contraseña incorrectos. Intenta nuevamente.');
        
        // Limpiar y enfocar campos
        document.getElementById('password').value = '';
        document.getElementById('usuario').focus();
        
        // Agregar efecto visual de error (shake)
        const container = document.querySelector('.login-container');
        container.style.animation = 'shake 0.5s';
        setTimeout(() => {
            container.style.animation = '';
        }, 500);
    }
});

// ============================================
// DETECTAR ENTER EN LOS INPUTS
// ============================================

const inputs = document.querySelectorAll('#usuario, #password');
inputs.forEach(input => {
    input.addEventListener('keypress', function(event) {
        if (event.key === 'Enter') {
            event.preventDefault();
            document.getElementById('loginForm').dispatchEvent(new Event('submit'));
        }
    });
});

// ============================================
// SEGURIDAD BÁSICA - VERIFICAR SESIÓN ACTIVA
// ============================================

window.addEventListener('DOMContentLoaded', function() {
    const sesionActiva = localStorage.getItem('usuarioActivo');
    
    if (sesionActiva) {
        // Ya hay sesión, redirigir directo según el rol
        console.log('✅ Sesión activa encontrada, redirigiendo...');
        
        try {
            const sesion = JSON.parse(sesionActiva);
            console.log('Usuario:', sesion.usuario, '| Rol:', sesion.rol);
            
            // Mostrar mensaje y redirigir
            mostrarCarga(`Sesión activa: ${sesion.usuario}`);
            
            setTimeout(() => {
                redirigirSegunRol(sesion.rol);
            }, 1000);
        } catch (error) {
            console.error('Error al leer sesión:', error);
            // Si hay error, limpiar localStorage
            localStorage.clear();
        }
    }
});

// ============================================
// FUNCIÓN DE LOGOUT (para debugging)
// ============================================

/**
 * Cierra la sesión actual y recarga la página
 * Disponible desde la consola para testing
 */
window.cerrarSesion = function() {
    localStorage.clear();
    console.log('🔴 Sesión cerrada');
    window.location.reload();
};

// ============================================
// MENSAJES DE CONSOLA INFORMATIVOS
// ============================================

console.log('%c🌟 Mentes Brillantes - Sistema de Login', 'color: #667eea; font-size: 16px; font-weight: bold;');
console.log('%cPara cerrar sesión desde consola: cerrarSesion()', 'color: #666; font-size: 12px;');
console.log('%cCredenciales de prueba:', 'color: #666; font-weight: bold;');
USUARIOS_VALIDOS.forEach(u => {
    const destino = u.rol === 'administrador' ? 'menu-admin' : 
                    u.rol === 'operador' ? 'menu-porteria' : 'menu-docente';
    console.log(`  - ${u.usuario} / ${u.password} (${u.rol}) → ${destino}`);
});