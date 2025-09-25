export interface Proveedor {
  id: number;
  nombre: string;
  contacto: string;
  telefono: string;
  email: string;
  direccion: string;
  fechaRegistro: string; // viene como ISO string desde el backend (yyyy-MM-dd)
}
