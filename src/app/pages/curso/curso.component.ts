import { Component, computed, inject, signal } from '@angular/core';
import { Router } from '@angular/router';

import {
  form,
  required,
  FormField
} from '@angular/forms/signals';

import { InscripcionService } from '../../services/inscripcion.service';

@Component({
  selector: 'app-curso',
  standalone: true,
  // imports: [FormField],
  templateUrl: './curso.component.html',
  styleUrl: './curso.component.css'
})
export class CursoComponent {

  servicio = inject(InscripcionService);
  private router = inject(Router);

  cursoModel = signal({
    curso: ''
  });

  estudianteValido = computed(() => {
    const estudiante = this.servicio.estudiante();
    return !!estudiante && estudiante.edad >= 16;
  });

  cursoForm = form(
    this.cursoModel,
    (path) => {
      required(path.curso);
    }
  );

  actualizarCurso(event: Event) {
    const value = (event.target as HTMLSelectElement).value;

    this.cursoModel.update(c => ({
      ...c,
      curso: value
    }));
  }

  guardar() {

    const curso = this.cursoModel();

    if (!curso.curso) {
      alert('Debe seleccionar un curso');
      return;
    }

    this.servicio.curso.set({
      curso: curso.curso,
      horario: 'Mañana'
    });

    this.router.navigate(['/confirmacion']);
  }
}