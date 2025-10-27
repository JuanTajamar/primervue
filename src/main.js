import { createApp } from 'vue'
import App from './App.vue'
import router from './Router'

var app = createApp(App)
app.config.globalProperties.$filters = {
    // Creamos dos metodos que recibiran "algo" y debolveran un resultado
    mayuscula(dato) {
        return dato.toUpperCase();
    },
    getNumeroDoble(numero) {
        return numero * 2;
    }
}

createApp(App)
.use(router)
.mount('#app')
