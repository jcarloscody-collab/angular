import { Routes } from '@angular/router';
import { PaginaNaoEncontradaComponent } from './components/pagina-nao-encontrada/pagina-nao-encontrada.component';

export const routes: Routes = [
    // {
    //     path: '',
    //     title: 'Inicial',
    //     component: InicialComponent,
    // },
    {
        path: '',
        redirectTo: '/componentes',
        // redirectTo: 'componentes',
        pathMatch: 'full',
    },
    {
        path: 'componentes',
        title: 'Componentes',
        loadComponent: () => import('./components/base/base.component').then(m => m.BaseComponent),
    },
    {
        path: 'componentes/primeiro',
        title: 'Primeiro',
        loadChildren: () => import('./components/primeiro/primeiro.routes').then(m => m.PrimeiroRoutes),
    },
    {
        path: 'componentes/segundo',
        title: 'Segundo',
        loadComponent: () => import('./components/segundo/segundo.component').then(m => m.SegundoComponent),
    },
    {
        path: '**',
        title: 'Página não Encontrada',
        component: PaginaNaoEncontradaComponent,
    },
];
