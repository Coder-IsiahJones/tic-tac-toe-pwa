import Aura from '@primeuix/themes/aura';
import { createPinia } from 'pinia';

import './main.css';
import PrimeVue from 'primevue/config';
import { registerSW } from 'virtual:pwa-register';
import { createApp } from 'vue';

import App from './App.vue';
import router from './router';

registerSW({ immediate: true });

const app = createApp(App);

app.use(createPinia());
app.use(router);
app.use(PrimeVue, {
  theme: {
    preset: Aura,
  },
});

app.mount('#app');
