import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ProveedorService } from '../../services/proveedor.service';
import { Proveedor } from '../../models/ProveedorDto';

@Component({
  selector: 'app-edit',
  standalone:false,
  template: `<app-form [proveedor]="proveedor" (submitForm)="actualizarProveedor($event)"></app-form>`
})
export class EditComponent implements OnInit {
  proveedor!: Proveedor;

  constructor(
    private proveedorService: ProveedorService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.proveedorService.getById(id).subscribe({
      next: data => this.proveedor = data,
      error: err => {
        console.error('Error cargando proveedor', err);
        alert('No se pudo cargar el proveedor');
      }
    });
  }

  actualizarProveedor(data: Partial<Proveedor>) {
    this.proveedorService.update(this.proveedor.id, data).subscribe({
      next: () => {
        alert('Proveedor actualizado correctamente');
        this.router.navigate(['/proveedores/list']); // redirige a la lista
      },
      error: err => {
        console.error('Error actualizando proveedor', err);
        alert('No se pudo actualizar el proveedor');
      }
    });
  }
}
