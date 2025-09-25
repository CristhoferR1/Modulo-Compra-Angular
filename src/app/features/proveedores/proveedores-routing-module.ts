import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ProveedoresHomeComponent } from './pages/home/home';
import { ProveedoresListComponent } from './pages/list/list';
import { CreateComponent } from './pages/create/create';
import { EditComponent } from './pages/edit/edit';

const routes: Routes = [
  {
    path: '',
    component: ProveedoresHomeComponent, // mini-home de proveedores
    children: [
      { path: 'list', component: ProveedoresListComponent },
      { path: 'create', component: CreateComponent },
      { path: 'edit/:id', component: EditComponent },
      { path: '', redirectTo: 'list', pathMatch: 'full' },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ProveedoresRoutingModule {}
