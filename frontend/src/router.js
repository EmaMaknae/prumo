import { createRouter, createWebHistory } from 'vue-router';

const routes = [
  { path: '/login', component: () => import('./views/Login.vue'), meta: { publica: true } },
  { path: '/cadastro', component: () => import('./views/Register.vue'), meta: { publica: true } },
  {
    path: '/',
    component: () => import('./components/AppLayout.vue'),
    children: [
      { path: '', component: () => import('./views/Dashboard.vue') },
      { path: 'clientes', component: () => import('./views/Clientes.vue') },
      { path: 'funcionarios', component: () => import('./views/Funcionarios.vue') },
      { path: 'perfil', component: () => import('./views/Perfil.vue') },
    ],
  },
  { path: '/:rest(.*)*', redirect: '/' },
];

const router = createRouter({ history: createWebHistory(), routes });

router.beforeEach((to) => {
  const logado = !!localStorage.getItem('token');
  if (!to.meta.publica && !logado) return '/login';
  if (to.meta.publica && logado) return '/';
});

export default router;
