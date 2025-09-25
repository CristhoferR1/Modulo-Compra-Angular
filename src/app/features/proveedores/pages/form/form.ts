import { Component, EventEmitter, Input, Output, OnInit, OnChanges, SimpleChanges } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { Proveedor } from '../../models/ProveedorDto';

@Component({
  selector: 'app-form',
  standalone:false,
  templateUrl: './form.html'
})
export class FormComponent implements OnInit, OnChanges {
  @Input() proveedor?: Proveedor;
  @Output() submitForm = new EventEmitter<Partial<Proveedor>>();

  form!: FormGroup;

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.initForm();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['proveedor'] && !changes['proveedor'].firstChange) {
      this.initForm();
    }
  }

  initForm() {
    this.form = this.fb.group({
      nombre: [this.proveedor?.nombre || '', Validators.required],
      contacto: [this.proveedor?.contacto || ''],
      telefono: [this.proveedor?.telefono || ''],
      email: [this.proveedor?.email || '', [Validators.email]],
      direccion: [this.proveedor?.direccion || ''],
      fechaRegistro: [this.proveedor?.fechaRegistro || '']
    });
  }

  onSubmit() {
    if (this.form.valid) {
      this.submitForm.emit(this.form.value);
    }
  }
}
