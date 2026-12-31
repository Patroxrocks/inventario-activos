const NIVELES = ['Alta', 'Media', 'Baja']

// Definición única de los campos: la usan el formulario, la validación y la tabla.
export const CAMPOS = [
  {
    nombre: 'codigo',
    etiqueta: 'Código',
    obligatorio: true,
    placeholder: 'Identificador único, ej: SRV-001',
    ancho: 'col-md-4',
  },
  {
    nombre: 'nombre',
    etiqueta: 'Nombre del Activo',
    columna: 'Nombre',
    obligatorio: true,
    placeholder: 'Nombre descriptivo',
    ancho: 'col-md-8',
  },
  {
    nombre: 'descripcion',
    etiqueta: 'Descripción',
    tipo: 'textarea',
    obligatorio: true,
    placeholder: 'De qué trata, tecnología y versiones',
    ancho: 'col-12',
  },
  {
    nombre: 'tipoActivo',
    etiqueta: 'Tipo de Activo',
    columna: 'Tipo',
    opciones: ['Hardware', 'Software', 'Información / Datos', 'Servicios'],
    inicial: 'Hardware',
    ancho: 'col-md-4',
  },
  {
    nombre: 'direccionIp',
    etiqueta: 'Dirección IP',
    placeholder: 'Ej: 192.168.1.10 (opcional)',
    ancho: 'col-md-4',
  },
  {
    nombre: 'ubicacion',
    etiqueta: 'Ubicación',
    opciones: ['Física', 'Lógica'],
    textos: {
      Física: 'Física (servidor, rack, máquina)',
      Lógica: 'Lógica (máquina virtual, nube)',
    },
    inicial: 'Física',
    ancho: 'col-md-4',
  },
  {
    nombre: 'propietario',
    etiqueta: 'Propietario',
    obligatorio: true,
    placeholder: 'Área o persona que "posee" el activo',
    ancho: 'col-md-6',
  },
  {
    nombre: 'responsable',
    etiqueta: 'Responsable',
    obligatorio: true,
    placeholder: 'Persona o rol encargado del uso/seguridad',
    ancho: 'col-md-6',
  },
  {
    nombre: 'confidencialidad',
    etiqueta: 'Confidencialidad Requerida',
    columna: 'Confidencialidad',
    opciones: NIVELES,
    inicial: 'Media',
    ancho: 'col-md-4',
  },
  {
    nombre: 'integridad',
    etiqueta: 'Integridad Requerida',
    columna: 'Integridad',
    opciones: NIVELES,
    inicial: 'Media',
    ancho: 'col-md-4',
  },
  {
    nombre: 'disponibilidad',
    etiqueta: 'Disponibilidad Requerida',
    columna: 'Disponibilidad',
    opciones: NIVELES,
    inicial: 'Media',
    ancho: 'col-md-4',
  },
  {
    nombre: 'clasificacion',
    etiqueta: 'Clasificación Información',
    columna: 'Clasificación',
    opciones: ['Interna', 'Pública', 'Confidencial'],
    inicial: 'Interna',
    ancho: 'col-md-4',
  },
  {
    nombre: 'fechaParchado',
    etiqueta: 'Fecha Actualización Parchado',
    columna: 'Fecha Parchado',
    tipo: 'date',
    ancho: 'col-md-4',
  },
  {
    nombre: 'estado',
    etiqueta: 'Estado',
    opciones: ['Activo', 'Obsoleto', 'Bajo Revisión', 'Mantenimiento'],
    inicial: 'Activo',
    ancho: 'col-md-4',
  },
]

export const ESTADOS = CAMPOS.find((campo) => campo.nombre === 'estado').opciones

export const ACTIVO_VACIO = Object.fromEntries(
  CAMPOS.map((campo) => [campo.nombre, campo.inicial ?? '']),
)

export function recortarActivo(activo) {
  return Object.fromEntries(
    CAMPOS.map(({ nombre }) => [nombre, String(activo[nombre] ?? '').trim()]),
  )
}

export function esIpValida(ip) {
  const octeto = '(25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]?\\d)'
  if (new RegExp(`^${octeto}(\\.${octeto}){3}$`).test(ip)) return true

  // IPv6: el navegador ya sabe interpretarla dentro de una URL.
  if (!ip.includes(':') || !/^[0-9a-f:.]+$/i.test(ip)) return false
  try {
    return Boolean(new URL(`http://[${ip}]`))
  } catch {
    return false
  }
}

// Devuelve un objeto { campo: mensaje }; vacío si el activo es válido.
export function validarActivo(activo, activos, idEditado = null) {
  const errores = {}

  for (const { nombre, etiqueta, obligatorio } of CAMPOS) {
    if (obligatorio && !activo[nombre]) errores[nombre] = `${etiqueta} es obligatorio.`
  }

  const codigo = activo.codigo.toLowerCase()
  const repetido = activos.some(
    (otro) => otro.id !== idEditado && otro.codigo.trim().toLowerCase() === codigo,
  )
  if (codigo && repetido) {
    errores.codigo = `Ya existe un activo con el código "${activo.codigo}".`
  }

  if (activo.direccionIp && !esIpValida(activo.direccionIp)) {
    errores.direccionIp = 'Escribe una dirección IP válida, ej: 192.168.1.10.'
  }

  return errores
}

function normalizar(texto) {
  return String(texto ?? '')
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()
}

// Busca en todos los campos, sin distinguir mayúsculas ni tildes.
export function filtrarActivos(activos, busqueda) {
  const texto = normalizar(busqueda.trim())
  if (!texto) return activos
  return activos.filter((activo) =>
    CAMPOS.some(({ nombre }) => normalizar(activo[nombre]).includes(texto)),
  )
}
