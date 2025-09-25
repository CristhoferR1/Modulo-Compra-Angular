import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { RouterModule } from '@angular/router';   // 👈 Agregar
import { HttpClientModule } from '@angular/common/http';
import { AppRoutingModule } from './app-routing-module'; // ojo con el nombre
import { AppComponent } from '../app/app';   // 👈 Ajustar ruta

@NgModule({
  declarations: [AppComponent],
  imports: [
    BrowserModule,
    RouterModule,        // 👈 Necesario para <router-outlet> y routerLink
     HttpClientModule,
    AppRoutingModule,
  ],
  bootstrap: [AppComponent],
})
export class AppModule {}
