import { Injectable, signal } from '@angular/core';

export interface Estudiante {
    nombre: string;
    edad: number;
}

export interface Curso {
    curso: string;
    horario: string;
}

@Injectable({
    providedIn: 'root'
})
export class InscripcionService {

    estudiante = signal<Estudiante | null>(null);

    curso = signal<Curso | null>(null);

}