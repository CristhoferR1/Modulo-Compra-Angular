import { Component, EventEmitter, Input, Output, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { OrdenCompra } from '../../models/orden-compra.model';
import { Proveedor } from '../../models/orden-compra.model';
import { ProveedorService } from '../../services/proveedor.service';

@Component({
  selector: 'app-orden-form',
  standalone:false,
  templateUrl: './form.html'
})
export class FormComponent implements OnInit {
  @Input() orden?: OrdenCompra;
  @Output() submitForm = new EventEmitter<Partial<OrdenCompra>>();
  form!: FormGroup;

  proveedores: Proveedor[] = [];
  cargando = true;

  constructor(
    private fb: FormBuilder,
    private proveedorService: ProveedorService
  ) {}

  ngOnInit() {
    this.form = this.fb.group({
      proveedorId: [this.orden?.proveedor.id ?? '', Validators.required],
      fechaOrden: [this.orden?.fechaOrden ?? '', Validators.required],
      estado: [this.orden?.estado ?? '', Validators.required],
      codigoOrden: [this.orden?.codigoOrden ?? '']
    });

    this.proveedorService.getAll().subscribe({
      next: (data) => {
        this.proveedores = data;
        this.cargando = false;
      },
      error: () => {
        this.proveedores = [];
        this.cargando = false;
      }
    });
  }

  onSubmit() {
    if (this.form.valid) {
      this.submitForm.emit(this.form.value as Partial<OrdenCompra>);
    }
  }
}
