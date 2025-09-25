import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';

import { OrdenCompraRoutingModule } from './orden-compra-routing-module';
import { ListComponent } from './pages/list/list';
import { CreateComponent } from './pages/create/create';
import { EditComponent } from './pages/edit/edit';
import { FormComponent } from './pages/form/form';
import { OrdenCompraHomeComponent } from './pages/home/home';

@NgModule({
  declarations: [
    ListComponent,
    CreateComponent,
    EditComponent,
    FormComponent,
    OrdenCompraHomeComponent
  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    OrdenCompraRoutingModule
  ]
})
export class OrdenCompraModule {}
