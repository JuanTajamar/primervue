// Necesitamos las librerias de navegación que hemos
// incluido con "npm install vue-router"
import { createRouter, createWebHistory } from 'vue-router'
import HomeComponent from './components/HomeComponent.vue'
import CineComponent from './components/CineComponent.vue'
import MusicaComponent from './components/MusciaComponent.vue'
import CicloVida from "./components/CicloVida.vue"
import DirectivasComponent from "./components/DirectivasComponent.vue"
import ParImpar from './components/ParImpar.vue'
import PropiedadConmutada from './components/PropiedadConmutada.vue'
import MetodosFilters from  './components/MetodosFilters.vue'

// Un array con las rutas de navegación
const myRoutes = [
    { path: "/", component: HomeComponent },
    { path: "/musica", component: MusicaComponent },
    { path: "/cine", component: CineComponent },
    { path: "/ciclosvida", component: CicloVida },
    { path: "/directivas", component: DirectivasComponent },
    { path: "/parimpar", component: ParImpar },
    { path: "/propiedadconmutada", component: PropiedadConmutada },
    { path: "/filters", component: MetodosFilters }
]

// Creamos una variable para el "router" indicando el tipo de navegaciño y
// las rutas
const router = createRouter({
    history: createWebHistory(),
    routes: myRoutes
})

// La constante "router" es la que utilizará el fichero "main.js"
// Debemos exportala para que sea utilizada
export default router;