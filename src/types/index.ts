// API Response Types
export interface ApiResponse<T> {
  data?: T;
  message?: string;
  statusCode?: number;
  timestamp?: string;
}

// Auth Types
export interface LoginRequest {
  correo: string;
  contrasena: string;
}

export interface RegisterRequest {
  nombre: string;
  correo: string;
  telefono?: string;
  contrasena: string;
}

export interface AuthResponse {
  token: string;
  expiration: string;
  user: User;
}

export interface User {
  id: number;
  nombre: string;
  correo: string;
  telefono?: string;
  fechaRegistro: string;
  esAdmin: boolean;
}

// Municipality Types
export interface Municipalidad {
  id: number;
  nombre: string;
  descripcion?: string;
  fechaRegistro: string;
}

// Event Types
export interface Evento {
  id: number;
  municipalidadId: number;
  municipalidadNombre: string;
  nombre: string;
  descripcion?: string;
  ubicacion?: string;
  fechaEvento?: string;
  precio?: number;
  hora?: string;
  imagenUrl?: string;
  destacado: boolean;
  fechaPublicacion: string;
}

export interface CreateEvento {
  municipalidadId: number;
  nombre: string;
  descripcion?: string;
  ubicacion?: string;
  fechaEvento?: string;
  precio?: number;
  hora?: string;
  imagenUrl?: string;
  destacado: boolean;
}

export interface UpdateEvento {
  municipalidadId: number;
  nombre: string;
  descripcion?: string;
  ubicacion?: string;
  fechaEvento?: string;
  precio?: number;
  hora?: string;
  imagenUrl?: string;
  destacado: boolean;
}

export interface EventoSearch {
  termino: string;
  municipalidadId?: number;
}

// Coupon Types
export interface Cupon {
  id: number;
  municipalidadId: number;
  municipalidadNombre: string;
  titulo: string;
  informacion: string;
  comoUsar?: string;
  validoHasta: string;
  valoracion: number;
  disponibles: number;
  codigoPdf?: string;
  negocioNombre?: string;
  negocioDireccion?: string;
  negocioTelefono?: string;
  fechaPublicacion: string;
  canDownload: boolean;
}

export interface CreateCupon {
  municipalidadId: number;
  titulo: string;
  informacion: string;
  comoUsar?: string;
  validoHasta: string;
  valoracion: number;
  disponibles: number;
  codigoPdf?: string;
  negocioNombre?: string;
  negocioDireccion?: string;
  negocioTelefono?: string;
}

export interface UpdateCupon {
  municipalidadId: number;
  titulo: string;
  informacion: string;
  comoUsar?: string;
  validoHasta: string;
  valoracion: number;
  disponibles: number;
  codigoPdf?: string;
  negocioNombre?: string;
  negocioDireccion?: string;
  negocioTelefono?: string;
}

export interface CuponSearch {
  termino: string;
  municipalidadId?: number;
}

export interface DescargarCuponResponse {
  message: string;
  pdfBase64: string;
  codigoVerificacion: string;
}

// Admin Types
export interface AdminStats {
  totalUsuarios: number;
  totalEventos: number;
  totalCupones: number;
  totalRedenciones: number;
  cuponesDisponibles: number;
}

export interface UpdateMunicipalidad {
  nombre: string;
  descripcion?: string;
}

export interface UpdateUsuario {
  nombre: string;
  correo: string;
  telefono?: string;
}

// Search Types
export interface BusquedaAvanzadaRequest {
  termino: string;
  municipalidadId?: number;
}

export interface BusquedaAvanzadaResponse {
  resultados: CuponBusqueda[];
}

export interface CuponBusqueda {
  tipo: string;
  nombre: string;
}
