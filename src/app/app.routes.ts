import { Routes } from '@angular/router';

import { EstudianteComponent } from './pages/estudiante/estudiante.component';
import { CursoComponent } from './pages/curso/curso.component';
import { ConfirmacionComponent } from './pages/confirmacion/confirmacion.component';

export const routes: Routes = [
    {
        path: '',
        redirectTo: 'estudiante',
        pathMatch: 'full'
    },
    {
        path: 'estudiante',
        component: EstudianteComponent
    },
    {
        path: 'curso',
        component: CursoComponent
    },
    {
        path: 'confirmacion',
        component: ConfirmacionComponent
    }
];