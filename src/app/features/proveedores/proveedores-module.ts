import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { ProveedoresRoutingModule } from './proveedores-routing-module';

import { ProveedoresHomeComponent } from './pages/home/home';
import { ProveedoresListComponent } from './pages/list/list';
import { CreateComponent } from './pages/create/create';
import { EditComponent } from './pages/edit/edit';
import { FormComponent } from './pages/form/form';

@NgModule({
  declarations: [
    ProveedoresHomeComponent,
    ProveedoresListComponent,
    CreateComponent,
    EditComponent,
    FormComponent,
  ],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    ProveedoresRoutingModule, // <-- Importante
  ],
})
export class ProveedoresModule {}
