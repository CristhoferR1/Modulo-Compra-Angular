export interface OrdenCompra {
  id: number;
  codigoOrden: string;
  fechaOrden: string;
  estado: string;
  proveedor: Proveedor;   // 👈 objeto completo
}
export interface Proveedor {
  id: number;
  nombre: string;
  contacto: string;
  telefono: string;
  email: string;
  direccion: string;
  fechaRegistro: string;
}
