import { Component, computed, inject } from '@angular/core';

import { InscripcionService } from '../../services/inscripcion.service';

@Component({
  selector: 'app-confirmacion',
  standalone: true,
  templateUrl: './confirmacion.component.html'
})
export class ConfirmacionComponent {

  servicio = inject(InscripcionService);

  datosCompletos = computed(() => {

    return (
      this.servicio.estudiante() &&
      this.servicio.curso()
    );

  });

}