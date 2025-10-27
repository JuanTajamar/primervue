<template>
    <div>
        <h1>Metodos Filters</h1>
        <ul>
            <li v-for="num in numeros" :key="num" id="lista">
                Número: {{ num }}
                Doble: {{ $filters.getNumeroDoble(num) }}
            </li>
        </ul>
        <hr>
        <ul>
            <li v-for="name in nombres" :key="name" id="lista">
                {{ $filters.mayuscula(name) }}
            </li>
        </ul>
    </div>   
</template>

<script>
    export default {
        name: "MetodosFilters",
        data() {
            return {
                numeros: [55,25,7,234,8,123,734],
                nombres: ["Juan", "Paco", "Jose", "Angel", "Asil"]
            }
        }
    }
</script>

<style>
    #lista {
        text-decoration: none;
    }
</style>