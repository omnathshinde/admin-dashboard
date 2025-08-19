import { Routes } from '@angular/router';

import { Home } from 'src/app/layout/home/home';

export const routes: Routes = [
	{
		path: 'login',
		loadComponent: () => import('src/app/layout/login/login').then((m) => m.Login),
	},
	{
		path: '',
		component: Home,
		children: [
			{
				path: '',
				loadComponent: () =>
					import('src/app/layout/dashboard/dashboard').then((m) => m.Dashboard),
			},
			{
				path: 'masters',
				children: [
					{
						path: 'role',
						loadComponent: () => import('src/app/main/role/role').then((m) => m.Role),
					},
					{
						path: 'user',
						loadComponent: () => import('src/app/main/user/user').then((m) => m.User),
					},
				],
			},
			{
				path: 'reports',
				children: [
					{
						path: 'inward',
						loadComponent: () =>
							import('src/app/pages/inward/inward').then((m) => m.Inward),
					},
					{
						path: 'qc',
						loadComponent: () => import('src/app/reports/qc/qc').then((m) => m.Qc),
					},
				],
			},
		],
	},
	{ path: '**', redirectTo: '' },
];
