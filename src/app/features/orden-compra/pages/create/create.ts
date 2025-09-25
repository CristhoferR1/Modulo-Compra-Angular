import { Component } from '@angular/core';
import { OrdenCompraService } from '../../services/orden-compra.service';
import { Router } from '@angular/router';

@Component({
  template: `<app-orden-form (submitForm)="crear($event)"></app-orden-form>`,
  standalone:false
})
export class CreateComponent {
  constructor(private service: OrdenCompraService, private router: Router) {}

  crear(data: any) {
    this.service.create(data).subscribe(() => this.router.navigate(['/orden-compra']));
  }
}
