import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ProveedorService } from '../../services/proveedor.service';
import { Proveedor } from '../../models/ProveedorDto';

@Component({
  selector: 'app-proveedores-list',
  standalone:false,
  templateUrl: './list.html'
})
export class ProveedoresListComponent implements OnInit {
  proveedores: Proveedor[] = [];
  cargando = true;

  constructor(private proveedorService: ProveedorService, private router: Router) {}

  ngOnInit(): void {
    this.proveedorService.getAll().subscribe({
      next: data => {
        this.proveedores = data;
        this.cargando = false;
      },
      error: err => {
        console.error('Error cargando proveedores', err);
        this.cargando = false;
      }
    });
  }

  editar(id: number) {
    this.router.navigate(['/proveedores/edit', id]);
  }
  borrar(id: number) {
  // Confirmación antes de eliminar
  const confirmar = window.confirm('¿Deseas eliminar este proveedor?');
  if (!confirmar) return;

  this.proveedorService.delete(id).subscribe({
    next: () => {
      // Eliminar del arreglo local para que la tabla se actualice inmediatamente
      this.proveedores = this.proveedores.filter(p => p.id !== id);
      alert('Proveedor eliminado correctamente.');
    },
    error: err => {
      console.error('Error al eliminar proveedor', err);
      alert('No se pudo eliminar el proveedor.');
    }
  });
  }}
