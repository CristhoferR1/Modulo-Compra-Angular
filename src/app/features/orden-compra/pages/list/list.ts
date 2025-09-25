import { Component, OnInit } from '@angular/core';
import { OrdenCompraService } from '../../services/orden-compra.service';
import { OrdenCompra } from '../../models/orden-compra.model';
import { Router } from '@angular/router';

@Component({
  selector: 'app-orden-list',
  standalone:false,
  templateUrl: './list.html'
})
export class ListComponent implements OnInit {
  ordenes: OrdenCompra[] = [];

  constructor(private service: OrdenCompraService, private router: Router) {}

  ngOnInit() {
    this.cargar();
  }

  cargar() {
    this.service.getAll().subscribe(data => this.ordenes = data);
  }
  goEdit(id: number) {
    this.router.navigate(['orden-compra/edit', id]);
  }

    goCreate() {
    this.router.navigate(['orden-compra/create']);
  }

  eliminar(id: number) {
    if (confirm('¿Eliminar orden?')) {
      this.service.delete(id).subscribe(() => this.cargar());
    }
  }
}
