import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: '',
        redirectTo: '/quiz',
        pathMatch: 'full'
    },
    {
        path: 'quiz',
        loadComponent: () => import('./components/quiz/quiz.component').then(c => c.Quiz),
    }
];
