import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { ProveedorService } from '../../services/proveedor.service';
import { Proveedor } from '../../models/ProveedorDto';

@Component({
  selector: 'app-create',
  standalone:false,
  template: `<app-form (submitForm)="crearProveedor($event)"></app-form>`
})
export class CreateComponent {

  constructor(
    private proveedorService: ProveedorService,
    private router: Router
  ) {}

  crearProveedor(data: Partial<Proveedor>) {
    this.proveedorService.create(data).subscribe({
      next: () => {
        alert('Proveedor creado correctamente');
        this.router.navigate(['/proveedores/list']); // redirige a la lista
      },
      error: err => {
        console.error('Error creando proveedor', err);
        alert('No se pudo crear el proveedor');
      }
    });
  }
}
