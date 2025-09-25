import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AppComponent } from './app';

const routes: Routes = [
  { path: '', component: AppComponent }, // tu landing page
  {
    path: 'proveedores',
    loadChildren: () =>
      import('./features/proveedores/proveedores-module')
        .then(m => m.ProveedoresModule),
  },
  {
    path: 'orden-compra',
    loadChildren: () => import('./features/orden-compra/orden-compra-module')
      .then(m => m.OrdenCompraModule)
  },
  { path: '**', redirectTo: '' },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
