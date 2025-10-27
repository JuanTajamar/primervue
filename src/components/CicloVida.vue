<template>
    <div>
        <h1>Ciclo vida y métodos VUE</h1>
        <h2 style="color:red">{{ mensaje }}</h2>
        <button @click="cambiarMensaje()">Mostrar mensaje</button>
    </div>
</template>

<script>
    export default {
        name: "CicloVida",
        data() {
            return {
                mensaje: "Hoy es viernes!!!"
            }
        },
        methods: {
            // Aqui incluiremos nuestros metodos personalizados
            cambiarMensaje() {
                // Para acceder a las variable de "data()" del component
                // debemos utilizar la palabra this
                this.mensaje = "Hoy se sale!!!";
                
            }
        },
        mounted() {
            console.log("Component mounted");
        },
        created() {
            console.log("Component created");
        },
        updated() {
            console.log("Component updated");
        },
        unmounted() {
            console.log("Component unmounted")
        }
    }
</script>

<style>

</style>