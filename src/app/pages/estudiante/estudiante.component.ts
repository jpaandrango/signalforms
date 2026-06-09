import { Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';

import {
  form,
  required,
  min,
  FormField
} from '@angular/forms/signals';

import { InscripcionService } from '../../services/inscripcion.service';

@Component({
  selector: 'app-estudiante',
  standalone: true,
  imports: [FormField], // 👈 IMPORTANTE
  templateUrl: './estudiante.component.html'
})
export class EstudianteComponent {

  private servicio = inject(InscripcionService);
  private router = inject(Router);

  estudianteModel = signal({
    nombre: '',
    edad: 0
  });

  estudianteForm = form(
    this.estudianteModel,
    (path) => {
      required(path.nombre);
      min(path.edad, 16);
    }
  );

  guardar() {

    const estudiante = this.estudianteModel();

    const nombreRegex = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/;

    if (!estudiante.nombre.trim()) {
      alert('El nombre es obligatorio');
      return;
    }

    if (estudiante.nombre.length < 3) {
      alert('El nombre debe tener al menos 3 caracteres');
      return;
    }

    if (!nombreRegex.test(estudiante.nombre)) {
      alert('El nombre solo puede contener letras');
      return;
    }

    if (estudiante.edad < 16) {
      alert('La edad mínima es 16 años');
      return;
    }

    if (estudiante.edad > 100) {
      alert('Ingrese una edad válida');
      return;
    }

    this.servicio.estudiante.set(estudiante);

    this.router.navigate(['/curso']);
  }
}