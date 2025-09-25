import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { OrdenCompraService } from '../../services/orden-compra.service';
import { OrdenCompra } from '../../models/orden-compra.model';

@Component({
  template: `<app-orden-form [orden]="orden" (submitForm)="actualizar($event)"></app-orden-form>`,
  standalone:false
})
export class EditComponent implements OnInit {
  orden?: OrdenCompra;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private service: OrdenCompraService
  ) {}

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.service.getById(id).subscribe(o => (this.orden = o));
  }

  actualizar(data: Partial<OrdenCompra>) {
    if (!this.orden?.id) return;
    this.service.update(this.orden.id, data)
      .subscribe(() => this.router.navigate(['/orden-compra']));
  }
}
