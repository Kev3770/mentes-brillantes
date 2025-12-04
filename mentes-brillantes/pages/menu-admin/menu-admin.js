// ============================================
// MENTES BRILLANTES - MENÚ ADMIN
// Archivo: menu-admin.js
// ============================================

// ============================================
// DATOS DE GRADOS
// ============================================
// Array con la información de todos los grados disponibles
const GRADOS = [
    {
        id: 'parvulos',
        nombre: 'Párvulos',
        descripcion: 'Niños de 3 años',
        color: '#FF6B9D',
        totalEstudiantes: 0
    },
    {
        id: 'jardin',
        nombre: 'Jardín',
        descripcion: 'Niños de 4 años',
        color: '#FEC260',
        totalEstudiantes: 0
    },
    {
        id: 'pre-jardin',
        nombre: 'Pre-Jardín',
        descripcion: 'Niños de 5 años',
        color: '#A8E6CF',
        totalEstudiantes: 0
    },
    {
        id: 'transicion',
        nombre: 'Transición',
        descripcion: 'Niños de 6 años',
        color: '#9B9EFF',
        totalEstudiantes: 0
    }
];

// ============================================
// VERIFICACIÓN DE SESIÓN
// ============================================
/**
 * Verifica si hay una sesión activa y válida
 * Si no existe sesión, redirige al login
 * Si existe, muestra información del usuario en la interfaz
 */
function verificarSesion() {
    // Obtener datos de sesión desde localStorage
    const sesionActiva = localStorage.getItem('usuarioActivo');
    const usuario = localStorage.getItem('usuario');
    const rol = localStorage.getItem('rol');
    
    // Si no existe sesión, redirigir al login
    if (!sesionActiva || !usuario) {
        window.location.href = '../login/login.html';
        return false;
    }
    
    try {
        // Convertir los datos JSON a objeto
        const sesion = JSON.parse(sesionActiva);
        
        // Mostrar el nombre del usuario en el encabezado
        document.getElementById('nombreUsuario').textContent = `Bienvenido, ${sesion.usuario}`;
        
        // Obtener el elemento del badge de rol
        const rolBadge = document.getElementById('rolUsuario');
        rolBadge.textContent = sesion.rol;
        
        // Cambiar el color del badge según el tipo de rol
        if (sesion.rol === 'administrador') {
            rolBadge.style.background = '#e74c3c';  // Rojo para admin
        } else if (sesion.rol === 'docente') {
            rolBadge.style.background = '#3498db';  // Azul para docente
        } else if (sesion.rol === 'operador') {
            rolBadge.style.background = '#2ecc71';  // Verde para operador
        }
        
        return true;
        
    } catch (error) {
        // Si hay error al leer los datos, limpiar todo y redirigir
        localStorage.clear();
        window.location.href = '../login/login.html';
        return false;
    }
}

// ============================================
// RENDERIZADO DE GRADOS
// ============================================
/**
 * Genera dinámicamente las tarjetas (cards) de cada grado
 * Crea un card visual por cada grado en el array GRADOS
 */
function renderizarGrados() {
    const gridContainer = document.getElementById('gradosGrid');
    
    // Limpiar el contenedor antes de agregar nuevos elementos
    gridContainer.innerHTML = '';
    
    // Iterar sobre cada grado y crear su tarjeta
    GRADOS.forEach((grado, index) => {
        // Crear el elemento div para la tarjeta
        const cardDiv = document.createElement('div');
        cardDiv.className = 'grado-card';
        cardDiv.setAttribute('data-grado', grado.id);
        cardDiv.style.setProperty('--color-grado', grado.color);
        
        // Asignar función de click para seleccionar el grado
        cardDiv.addEventListener('click', () => seleccionarGrado(grado.id));
        
        // Construir el contenido HTML de la tarjeta
        cardDiv.innerHTML = `
            <div class="grado-info">
                <h3>${grado.nombre}</h3>
                <p>${grado.descripcion}</p>
            </div>
            <span class="estudiantes-count" style="background: ${grado.color};">
                ${grado.totalEstudiantes} estudiantes
            </span>
        `;
        
        // Agregar la tarjeta al contenedor principal
        gridContainer.appendChild(cardDiv);
    });
}

// ============================================
// SELECCIÓN DE GRADO
// ============================================
/**
 * Guarda el grado seleccionado y navega a la página de gestión
 * @param {string} gradoId - ID del grado que se seleccionó
 */
function seleccionarGrado(gradoId) {
    // Buscar el grado completo en el array
    const gradoSeleccionado = GRADOS.find(g => g.id === gradoId);
    
    // Validar que el grado existe
    if (!gradoSeleccionado) {
        return;
    }
    
    // Guardar el grado seleccionado en localStorage para usarlo en la siguiente página
    localStorage.setItem('gradoSeleccionado', gradoId);
    localStorage.setItem('gradoInfo', JSON.stringify(gradoSeleccionado));
    
    // Aplicar efecto visual a la tarjeta seleccionada
    const card = document.querySelector(`[data-grado="${gradoId}"]`);
    if (card) {
        card.style.transform = 'scale(0.95)';  // Hace la tarjeta un poco más pequeña
        card.style.opacity = '0.7';            // Reduce la opacidad
    }
    
    // Esperar 300ms antes de navegar (para mostrar la animación)
    setTimeout(() => {
        // Mostrar mensaje temporal mientras se implementa la página destino
        alert(`Navegando a ${gradoSeleccionado.nombre}\n\nPágina de estudiantes aún no implementada.\n\nCuando esté lista, descomenta la línea de window.location.href`);
        
        // TODO: Descomentar cuando la página esté lista:
        // window.location.href = `../estudiantes/estudiantes.html?grado=${gradoId}`;
        // O alternativamente:
        // window.location.href = `../menu-estudiante/menu-estudiante.html?grado=${gradoId}`;
        
        // Restaurar el estilo de la tarjeta si no navegamos
        if (card) {
            card.style.transform = '';
            card.style.opacity = '';
        }
    }, 300);
}

// ============================================
// FUNCIONES DE NAVEGACIÓN
// ============================================
/**
 * Redirige a la página de registro de entrada
 * Aún no implementada - muestra alerta temporal
 */
function irAEntrada() {
    // TODO: Descomentar cuando la página esté lista
    // window.location.href = '../registro-entrada/entrada.html';
    
    // Mensaje temporal
    alert('Registro de Entrada\n\nPágina aún no implementada.\n\nDescomentar la línea de redirección cuando esté lista.');
}

/**
 * Redirige a la página de registro de salida
 * Aún no implementada - muestra alerta temporal
 */
function irASalida() {
    // TODO: Descomentar cuando la página esté lista
    // window.location.href = '../registro-salida/salida.html';
    
    // Mensaje temporal
    alert('Registro de Salida\n\nPágina aún no implementada.\n\nDescomentar la línea de redirección cuando esté lista.');
}

/**
 * Redirige a la página de reportes y estadísticas
 * Aún no implementada - muestra alerta temporal
 */
function irAReportes() {
    // TODO: Descomentar cuando la página esté lista
    // window.location.href = '../reportes/reportes.html';
    
    // Mensaje temporal
    alert('Reportes\n\nPágina aún no implementada.\n\nDescomentar la línea de redirección cuando esté lista.');
}

/**
 * Regresa a la página principal (index.html)
 */
function regresarInicio() {
    // Redirigir a la página de inicio
    window.location.href = '../../index.html';
}

// ============================================
// CERRAR SESIÓN
// ============================================
/**
 * Cierra la sesión del usuario actual
 * Pide confirmación, limpia localStorage y redirige al login
 */
function cerrarSesion() {
    // Pedir confirmación al usuario
    const confirmar = confirm('¿Estás seguro de que quieres cerrar sesión?');
    
    if (confirmar) {
        // Obtener nombre del usuario antes de limpiar (para uso futuro si es necesario)
        const usuario = localStorage.getItem('usuario');
        
        // Limpiar TODOS los datos guardados en localStorage
        localStorage.clear();
        
        // Alternativa: Limpiar solo claves específicas
        // localStorage.removeItem('usuarioActivo');
        // localStorage.removeItem('usuario');
        // localStorage.removeItem('rol');
        // localStorage.removeItem('gradoSeleccionado');
        // localStorage.removeItem('gradoInfo');
        
        // Redirigir a la página de login
        window.location.href = '../login/login.html';
    }
}

// ============================================
// CONTADOR DE ESTUDIANTES
// ============================================
/**
 * Actualiza el número de estudiantes por grado
 * Intenta obtener datos reales de localStorage
 * Si no existen, usa datos ficticios para demostración
 */
function actualizarConteoEstudiantes() {
    // Intentar obtener datos de estudiantes desde localStorage
    const estudiantesData = localStorage.getItem('estudiantes');
    
    if (estudiantesData) {
        try {
            // Convertir el JSON a array
            const estudiantes = JSON.parse(estudiantesData);
            
            // Contar cuántos estudiantes hay en cada grado
            GRADOS.forEach(grado => {
                const count = estudiantes.filter(e => e.grado === grado.id).length;
                grado.totalEstudiantes = count;
            });
            
        } catch (error) {
            // Si hay error al leer los datos, usar valores ficticios
            usarDatosFicticios();
        }
    } else {
        // Si no hay datos guardados, usar valores de prueba
        usarDatosFicticios();
    }
}

/**
 * Asigna valores de prueba a los contadores de estudiantes
 * Útil para demostración cuando no hay datos reales
 */
function usarDatosFicticios() {
    GRADOS[0].totalEstudiantes = 15; // Párvulos
    GRADOS[1].totalEstudiantes = 18; // Jardín
    GRADOS[2].totalEstudiantes = 20; // Pre-Jardín
    GRADOS[3].totalEstudiantes = 22; // Transición
}

// ============================================
// RESUMEN DEL DÍA
// ============================================
/**
 * Muestra estadísticas de asistencia del día actual
 * Calcula entradas, salidas y estudiantes presentes
 */
function mostrarResumenDia() {
    // Obtener registros de asistencia desde localStorage
    const asistenciasData = localStorage.getItem('asistencias');
    
    // Si no hay datos, no mostrar el resumen
    if (!asistenciasData) {
        return;
    }
    
    try {
        // Convertir JSON a array
        const asistencias = JSON.parse(asistenciasData);
        const hoy = new Date().toLocaleDateString('es-CO');
        
        // Filtrar solo las asistencias de hoy
        const asistenciasHoy = asistencias.filter(a => {
            const fechaAsistencia = new Date(a.fecha).toLocaleDateString('es-CO');
            return fechaAsistencia === hoy;
        });
        
        // Calcular estadísticas del día
        const entradas = asistenciasHoy.filter(a => a.tipo === 'entrada').length;
        const salidas = asistenciasHoy.filter(a => a.tipo === 'salida').length;
        const presentes = entradas - salidas; // Estudiantes que entraron pero no han salido
        
        // Actualizar los números en la interfaz
        document.getElementById('totalEntradas').textContent = entradas;
        document.getElementById('totalSalidas').textContent = salidas;
        document.getElementById('estudiantesPresentes').textContent = Math.max(0, presentes);
        
        // Hacer visible la sección de resumen
        document.getElementById('resumenDia').style.display = 'block';
        
    } catch (error) {
        // Si hay error al procesar, simplemente no mostrar el resumen
    }
}

// ============================================
// CONFIGURACIÓN DE EVENTOS
// ============================================
/**
 * Asigna funciones a todos los botones de la interfaz
 * Conecta cada botón con su función correspondiente
 */
function configurarEventListeners() {
    // Botón de cerrar sesión
    const btnLogout = document.getElementById('btnLogout');
    if (btnLogout) {
        btnLogout.addEventListener('click', cerrarSesion);
    }
    
    // Botón de registrar entrada
    const btnEntrada = document.getElementById('btnEntrada');
    if (btnEntrada) {
        btnEntrada.addEventListener('click', irAEntrada);
    }
    
    // Botón de registrar salida
    const btnSalida = document.getElementById('btnSalida');
    if (btnSalida) {
        btnSalida.addEventListener('click', irASalida);
    }
    
    // Botón de ver reportes
    const btnReportes = document.getElementById('btnReportes');
    if (btnReportes) {
        btnReportes.addEventListener('click', irAReportes);
    }
    
    // Botón de regresar al inicio
    const btnRegresar = document.getElementById('btnRegresar');
    if (btnRegresar) {
        btnRegresar.addEventListener('click', regresarInicio);
    }
}

// ============================================
// INICIALIZACIÓN DEL SISTEMA
// ============================================
/**
 * Punto de entrada principal
 * Se ejecuta cuando la página termina de cargar
 * Orden de ejecución:
 * 1. Verificar sesión (si falla, se detiene)
 * 2. Actualizar conteo de estudiantes
 * 3. Renderizar las tarjetas de grados
 * 4. Configurar eventos de botones
 * 5. Mostrar resumen del día (opcional)
 */
window.addEventListener('DOMContentLoaded', function() {
    
    // 1. CRÍTICO: Verificar sesión primero
    // Si no hay sesión válida, se redirige al login y se detiene
    const sesionValida = verificarSesion();
    
    if (!sesionValida) {
        return; // Detener la ejecución si no hay sesión
    }
    
    // 2. Actualizar el conteo de estudiantes por grado
    actualizarConteoEstudiantes();
    
    // 3. Renderizar las tarjetas de grados en pantalla
    renderizarGrados();
    
    // 4. Configurar los eventos de los botones
    configurarEventListeners();
    
    // 5. Mostrar el resumen de asistencia del día (si hay datos)
    mostrarResumenDia();
});

// ============================================
// FUNCIONES AUXILIARES GLOBALES
// ============================================
/**
 * Función global para cerrar sesión desde consola o scripts externos
 */
window.logout = cerrarSesion;

/**
 * Función para inspeccionar datos del sistema
 * Útil durante desarrollo y debugging
 */
window.verDatos = function() {
    const datos = {
        usuario: localStorage.getItem('usuario'),
        rol: localStorage.getItem('rol'),
        gradoSeleccionado: localStorage.getItem('gradoSeleccionado'),
        grados: GRADOS
    };
    return datos;
};

/**
 * Función para crear datos de prueba de estudiantes
 * Útil para probar la aplicación sin datos reales
 */
window.simularEstudiantes = function() {
    const estudiantes = [
        { id: 1, nombre: 'Juan Pérez', grado: 'parvulos' },
        { id: 2, nombre: 'María García', grado: 'parvulos' },
        { id: 3, nombre: 'Carlos López', grado: 'jardin' },
        { id: 4, nombre: 'Ana Martínez', grado: 'jardin' },
        { id: 5, nombre: 'Luis Rodríguez', grado: 'pre-jardin' },
        { id: 6, nombre: 'Laura Sánchez', grado: 'transicion' }
    ];
    
    localStorage.setItem('estudiantes', JSON.stringify(estudiantes));
    
    // Recargar la página para ver los cambios
    location.reload();
};