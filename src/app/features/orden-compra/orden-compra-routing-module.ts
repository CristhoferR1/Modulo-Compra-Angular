import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { OrdenCompraHomeComponent } from './pages/home/home';
import { ListComponent } from './pages/list/list';
import { CreateComponent } from './pages/create/create';
import { EditComponent } from './pages/edit/edit';

const routes: Routes = [
  { path: '', component: ListComponent }, // cuando entres a /orden-compra
  { path: 'create', component: CreateComponent },
  { path: 'edit/:id', component: EditComponent },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class OrdenCompraRoutingModule {}
