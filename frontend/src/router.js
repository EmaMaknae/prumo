import { createMemoryHistory, createRouter, createWebHistory } from 'vue-router';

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

// Na demonstração, a navegação fica em memória para funcionar dentro de outra página
const history = import.meta.env.MODE === 'demo' ? createMemoryHistory() : createWebHistory();
const router = createRouter({ history, routes });

router.beforeEach((to) => {
  const logado = !!localStorage.getItem('token');
  if (!to.meta.publica && !logado) return '/login';
  if (to.meta.publica && logado) return '/';
});

export default router;
