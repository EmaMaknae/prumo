import { createApp } from 'vue';
import { createPinia } from 'pinia';
import App from './App.vue';
import router from './router';
import { iniciarDemo } from './demo/api';
import './style.css';

if (import.meta.env.MODE === 'demo') iniciarDemo();

createApp(App).use(createPinia()).use(router).mount('#app');
