/**
 * ============================================
 * MENU-PORTERIA.JS
 * Sistema de Control de Asistencia - Mentes Brillantes
 * ============================================
 */

// ============================================
// DATOS DE PRUEBA
// ============================================
// Lista de estudiantes de ejemplo para testing
const ESTUDIANTES_MOCK = [
    { id: 'EST001', nombre: 'María González', grado: 'Párvulos', estado: 'presente', horaEntrada: '07:30' },
    { id: 'EST002', nombre: 'Juan Pérez', grado: 'Jardín', estado: 'ausente', horaEntrada: null },
    { id: 'EST003', nombre: 'Sofía Martínez', grado: 'Pre-Jardín', estado: 'presente', horaEntrada: '07:45' },
    { id: 'EST004', nombre: 'Diego López', grado: 'Transición', estado: 'presente', horaEntrada: '08:00' },
    { id: 'EST005', nombre: 'Ana Rodríguez', grado: 'Párvulos', estado: 'presente', horaEntrada: '07:35' }
];

// Array para almacenar los registros del día actual
const REGISTROS_HOY = [];

// ============================================
// INICIALIZACIÓN DEL SISTEMA
// ============================================
// Se ejecuta cuando la página termina de cargar
document.addEventListener('DOMContentLoaded', () => {
    // Verifica que el usuario tenga sesión activa
    verificarSesion();
    
    // Muestra la fecha y hora actual
    actualizarFechaHora();
    // Actualiza la hora cada segundo (reloj en tiempo real)
    setInterval(actualizarFechaHora, 1000);
    
    // Carga y muestra las estadísticas del día
    cargarEstadisticas();
    
    // Muestra los últimos 5 registros de entrada/salida
    cargarUltimosRegistros();
    
    // Configura todos los botones y eventos de click
    configurarEventListeners();
});

// ============================================
// VERIFICACIÓN DE SESIÓN
// ============================================
/**
 * Verifica que exista una sesión activa válida
 * Si no hay sesión, redirige al login
 * Si hay sesión, muestra el nombre del usuario en pantalla
 */
function verificarSesion() {
    const sesion = localStorage.getItem('usuarioActivo');
    
    // Si no existe sesión, redirige al login
    if (!sesion) {
        window.location.href = '../login/login.html';
        return false;
    }
    
    try {
        // Intenta leer los datos de la sesión
        const usuario = JSON.parse(sesion);
        // Muestra el nombre del usuario en la interfaz
        document.getElementById('nombreUsuario').textContent = usuario.usuario;
        return true;
    } catch (error) {
        // Si hay error al leer la sesión, limpia todo y redirige
        localStorage.clear();
        window.location.href = '../login/login.html';
        return false;
    }
}

// ============================================
// FECHA Y HORA EN TIEMPO REAL
// ============================================
/**
 * Actualiza la fecha y hora mostrada en pantalla
 * Se ejecuta cada segundo para mantener el reloj actualizado
 */
function actualizarFechaHora() {
    const ahora = new Date();
    
    // Formatea la fecha en español (Ejemplo: "Lunes, 4 de diciembre de 2025")
    const opciones = { 
        weekday: 'long',      // Día de la semana completo
        year: 'numeric',      // Año con 4 dígitos
        month: 'long',        // Mes completo
        day: 'numeric'        // Día del mes
    };
    const fecha = ahora.toLocaleDateString('es-CO', opciones);
    // Capitaliza la primera letra
    document.getElementById('fechaActual').textContent = 
        fecha.charAt(0).toUpperCase() + fecha.slice(1);
    
    // Formatea la hora en formato 24 horas (Ejemplo: "14:30:45")
    const hora = ahora.toLocaleTimeString('es-CO', { 
        hour12: false,        // Formato 24 horas
        hour: '2-digit',      // Hora con 2 dígitos
        minute: '2-digit',    // Minutos con 2 dígitos
        second: '2-digit'     // Segundos con 2 dígitos
    });
    document.getElementById('horaActual').textContent = hora;
}

// ============================================
// ESTADÍSTICAS DEL DÍA
// ============================================
/**
 * Calcula y muestra las estadísticas del día:
 * - Total de entradas
 * - Total de salidas
 * - Estudiantes presentes actualmente (entradas - salidas)
 */
function cargarEstadisticas() {
    // Obtiene todos los registros del día
    const registros = obtenerRegistrosHoy();
    
    // Cuenta cuántas entradas hay
    const entradas = registros.filter(r => r.tipo === 'entrada').length;
    // Cuenta cuántas salidas hay
    const salidas = registros.filter(r => r.tipo === 'salida').length;
    // Calcula estudiantes presentes (los que entraron pero no han salido)
    const presentes = entradas - salidas;
    
    // Actualiza los números en la interfaz
    document.getElementById('totalEntradas').textContent = entradas;
    document.getElementById('totalSalidas').textContent = salidas;
    document.getElementById('estudiantesPresentes').textContent = Math.max(0, presentes);
}

/**
 * Obtiene los registros del día desde localStorage
 * Si no hay registros guardados, retorna array vacío
 */
function obtenerRegistrosHoy() {
    const registrosData = localStorage.getItem('registrosHoy');
    
    if (registrosData) {
        try {
            // Intenta convertir el JSON guardado a array
            return JSON.parse(registrosData);
        } catch (error) {
            // Si hay error al leer, retorna array vacío
            return REGISTROS_HOY;
        }
    }
    
    // Si no hay datos guardados, retorna array vacío
    return REGISTROS_HOY;
}

// ============================================
// ÚLTIMOS REGISTROS
// ============================================
/**
 * Muestra los últimos 5 registros de entrada/salida en una tabla
 * Si no hay registros, muestra un mensaje informativo
 */
function cargarUltimosRegistros() {
    const registros = obtenerRegistrosHoy();
    const tbody = document.getElementById('tbodyRegistros');
    
    // Si no hay registros, muestra mensaje
    if (registros.length === 0) {
        tbody.innerHTML = `
            <tr class="registro-vacio">
                <td colspan="5">No hay registros aún hoy</td>
            </tr>
        `;
        return;
    }
    
    // Toma los últimos 5 registros y los invierte (más reciente primero)
    const ultimos = registros.slice(-5).reverse();
    
    // Genera las filas de la tabla con los registros
    tbody.innerHTML = ultimos.map(reg => `
        <tr>
            <td>${reg.hora}</td>
            <td><strong>${reg.estudiante}</strong></td>
            <td>${reg.grado}</td>
            <td><span class="tipo-${reg.tipo}">${reg.tipo === 'entrada' ? '➡️ Entrada' : '⬅️ Salida'}</span></td>
            <td>${reg.usuario}</td>
        </tr>
    `).join('');
}

// ============================================
// CONFIGURACIÓN DE EVENTOS
// ============================================
/**
 * Asigna funciones a todos los botones y elementos interactivos
 */
function configurarEventListeners() {
    // Botón de cerrar sesión
    document.getElementById('btnLogout').addEventListener('click', cerrarSesion);
    
    // Botones de acciones rápidas principales
    document.getElementById('btnEntrada').addEventListener('click', () => {
        registrarEntrada();
    });
    
    document.getElementById('btnSalida').addEventListener('click', () => {
        registrarSalida();
    });
    
    document.getElementById('btnBuscar').addEventListener('click', () => {
        abrirModalBusqueda();
    });
    
    document.getElementById('btnLista').addEventListener('click', () => {
        verListaPorGrado();
    });
    
    // Controles del modal de búsqueda
    document.getElementById('btnCerrarModal').addEventListener('click', cerrarModal);
    document.getElementById('btnBuscarSubmit').addEventListener('click', buscarEstudiante);
    
    // Cierra el modal si se hace click fuera de él
    document.getElementById('modalBusqueda').addEventListener('click', (e) => {
        if (e.target.id === 'modalBusqueda') {
            cerrarModal();
        }
    });
    
    // Permite buscar presionando Enter en el campo de búsqueda
    document.getElementById('inputBusqueda').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            buscarEstudiante();
        }
    });
    
    // Botón para ver todos los registros del día
    document.getElementById('btnVerMas').addEventListener('click', verTodosRegistros);
    
    // Botón de ayuda con instrucciones
    document.getElementById('btnAyuda').addEventListener('click', mostrarAyuda);
}

// ============================================
// FUNCIONES DE NAVEGACIÓN Y ACCIONES
// ============================================
/**
 * Abre formulario para registrar entrada de un estudiante
 * Actualmente muestra mensaje de "en desarrollo"
 */
function registrarEntrada() {
    alert('🚧 Función en desarrollo\n\nEsta función abrirá un formulario para registrar la entrada de un estudiante.\n\nFuncionalidad pendiente de implementar.');
    
    // TODO: Implementar navegación a página de registro de entrada
    // window.location.href = '../registro-entrada/entrada.html';
}

/**
 * Abre formulario para registrar salida de un estudiante
 * Debe verificar persona autorizada antes de permitir la salida
 */
function registrarSalida() {
    alert('🚧 Función en desarrollo\n\nEsta función abrirá un formulario para:\n\n1. Buscar al estudiante\n2. Verificar persona autorizada\n3. Registrar la salida\n\nFuncionalidad pendiente de implementar.');
    
    // TODO: Implementar navegación a página de registro de salida
    // window.location.href = '../registro-salida/salida.html';
}

/**
 * Muestra lista de estudiantes organizada por grado
 * Permite ver el estado de todos los estudiantes
 */
function verListaPorGrado() {
    alert('🚧 Función en desarrollo\n\nEsta función mostrará:\n\n• Lista de grados\n• Estudiantes por grado\n• Estado actual de cada uno\n\nFuncionalidad pendiente de implementar.');
    
    // TODO: Implementar navegación a lista por grados
    // window.location.href = '../lista-grados/lista.html';
}

/**
 * Abre vista completa de todos los registros del día
 * Incluirá filtros y opción de exportar
 */
function verTodosRegistros() {
    alert('🚧 Función en desarrollo\n\nEsta función mostrará todos los registros del día con:\n\n• Filtros por tipo, grado, hora\n• Opción de exportar\n• Estadísticas detalladas\n\nFuncionalidad pendiente de implementar.');
    
    // TODO: Implementar navegación a vista completa de registros
    // window.location.href = '../reportes/registros-dia.html';
}

// ============================================
// MODAL DE BÚSQUEDA DE ESTUDIANTES
// ============================================
/**
 * Abre el modal de búsqueda y enfoca el campo de texto
 */
function abrirModalBusqueda() {
    const modal = document.getElementById('modalBusqueda');
    modal.classList.add('show');
    // Enfoca automáticamente el campo para que el usuario pueda escribir
    document.getElementById('inputBusqueda').focus();
}

/**
 * Cierra el modal de búsqueda y limpia los campos
 */
function cerrarModal() {
    const modal = document.getElementById('modalBusqueda');
    modal.classList.remove('show');
    // Limpia el campo de búsqueda
    document.getElementById('inputBusqueda').value = '';
    // Limpia los resultados mostrados
    document.getElementById('resultadosBusqueda').innerHTML = '';
}

/**
 * Busca estudiantes por nombre, ID o grado
 * Muestra los resultados que coincidan con el término de búsqueda
 */
function buscarEstudiante() {
    const termino = document.getElementById('inputBusqueda').value.trim().toLowerCase();
    
    // Valida que se haya escrito algo
    if (!termino) {
        alert('⚠️ Por favor ingrese un nombre, ID o código para buscar');
        return;
    }
    
    // Busca coincidencias en el array de estudiantes mock
    const resultados = ESTUDIANTES_MOCK.filter(est => 
        est.nombre.toLowerCase().includes(termino) ||
        est.id.toLowerCase().includes(termino) ||
        est.grado.toLowerCase().includes(termino)
    );
    
    // Muestra los resultados encontrados
    mostrarResultados(resultados);
}

/**
 * Muestra los resultados de la búsqueda en tarjetas
 * Cada tarjeta muestra: nombre, ID, grado, estado y hora de entrada
 */
function mostrarResultados(resultados) {
    const container = document.getElementById('resultadosBusqueda');
    
    // Si no se encontró nada, muestra mensaje
    if (resultados.length === 0) {
        container.innerHTML = `
            <div style="text-align: center; padding: 40px; color: #7f8c8d;">
                <div style="font-size: 48px; margin-bottom: 10px;">😕</div>
                <p>No se encontraron estudiantes</p>
            </div>
        `;
        return;
    }
    
    // Genera una tarjeta por cada resultado encontrado
    container.innerHTML = resultados.map(est => `
        <div style="border: 2px solid #e0e0e0; padding: 15px; margin-bottom: 10px; border-radius: 8px; cursor: pointer; transition: all 0.3s;" 
             onmouseover="this.style.borderColor='#667eea'; this.style.background='#f5f7fa';" 
             onmouseout="this.style.borderColor='#e0e0e0'; this.style.background='white';">
            <div style="display: flex; justify-content: space-between; align-items: center;">
                <div>
                    <strong style="font-size: 16px; color: #2c3e50;">${est.nombre}</strong>
                    <div style="color: #7f8c8d; font-size: 14px; margin-top: 5px;">
                        ${est.id} | ${est.grado}
                    </div>
                </div>
                <div style="text-align: right;">
                    <div style="background: ${est.estado === 'presente' ? '#d4edda' : '#f8d7da'}; 
                                color: ${est.estado === 'presente' ? '#155724' : '#721c24'}; 
                                padding: 5px 12px; border-radius: 15px; font-weight: 600; font-size: 12px;">
                        ${est.estado === 'presente' ? '✅ Presente' : '❌ Ausente'}
                    </div>
                    ${est.horaEntrada ? `<div style="font-size: 12px; color: #7f8c8d; margin-top: 5px;">Entrada: ${est.horaEntrada}</div>` : ''}
                </div>
            </div>
        </div>
    `).join('');
}

// ============================================
// CERRAR SESIÓN
// ============================================
/**
 * Cierra la sesión del usuario actual
 * Pide confirmación antes de cerrar
 * Limpia todos los datos guardados y redirige al login
 */
function cerrarSesion() {
    if (confirm('¿Estás seguro de que deseas cerrar sesión?')) {
        // Limpia toda la información guardada
        localStorage.clear();
        // Redirige a la página de login
        window.location.href = '../login/login.html';
    }
}

// ============================================
// AYUDA E INSTRUCCIONES
// ============================================
/**
 * Muestra un diálogo con instrucciones de uso del menú portería
 * Explica cada función disponible
 */
function mostrarAyuda() {
    const mensaje = `
🚪 MENÚ PORTERÍA - GUÍA RÁPIDA

➡️ REGISTRAR ENTRADA
   • Cuando un estudiante llega
   • Registrar hora de entrada
   • No requiere verificación de persona

⬅️ REGISTRAR SALIDA
   • Cuando vienen a recoger al estudiante
   • Verificar persona autorizada
   • Registrar hora y responsable

🔍 BUSCAR ESTUDIANTE
   • Buscar por nombre, ID o grado
   • Ver estado actual (presente/ausente)
   • Ver hora de entrada si aplica

📋 LISTA POR GRADO
   • Ver todos los estudiantes de un grado
   • Estado actual de cada uno
   • Facilita toma de asistencia

📊 ESTADÍSTICAS
   • Resumen del día en tiempo real
   • Total de entradas y salidas
   • Estudiantes presentes

¿Necesitas más ayuda?
Contacta al administrador del sistema.
    `;
    
    alert(mensaje);
}

// ============================================
// FUNCIONES AUXILIARES GLOBALES
// ============================================
/**
 * Simula un registro de entrada o salida (para pruebas)
 * Elige un estudiante aleatorio y crea un registro
 */
window.simularRegistro = function(tipo = 'entrada') {
    // Elige un estudiante aleatorio de la lista
    const estudiante = ESTUDIANTES_MOCK[Math.floor(Math.random() * ESTUDIANTES_MOCK.length)];
    const usuario = JSON.parse(localStorage.getItem('usuarioActivo')).usuario;
    
    // Crea el objeto de registro
    const registro = {
        hora: new Date().toLocaleTimeString('es-CO', { hour: '2-digit', minute: '2-digit' }),
        estudiante: estudiante.nombre,
        grado: estudiante.grado,
        tipo: tipo,
        usuario: usuario
    };
    
    // Agrega el registro al array y lo guarda
    REGISTROS_HOY.push(registro);
    localStorage.setItem('registrosHoy', JSON.stringify(REGISTROS_HOY));
    
    // Actualiza la interfaz con los nuevos datos
    cargarEstadisticas();
    cargarUltimosRegistros();
};

/**
 * Limpia todos los registros del día
 * Útil para resetear y empezar de nuevo
 */
window.limpiarRegistros = function() {
    REGISTROS_HOY.length = 0;
    localStorage.removeItem('registrosHoy');
    cargarEstadisticas();
    cargarUltimosRegistros();
};

// ============================================
// FIN DEL ARCHIVO
// ============================================