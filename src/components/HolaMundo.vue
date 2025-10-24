<template>
    <div>
        <h1>Mi primer vue de viernes, que ilusión!!!</h1>
        <img id="img" src="../assets/imagenes/OIP.webp" alt="Pokemon">
        <h3>Hecho por {{nombre}}  {{apellidos}}</h3>
        <h4>Edad {{edad}}</h4>
    </div>    
</template>

<script>
    // Vue utiliza codigo js (especial)
    // cada component que generemos debe tener un nombre obligatorio
    // y debemos exportarlo con dicho nombre. El "name" es la etiqueta
    // utilizaran otro componentes dpara dibujar
    export default {
        name: "HolaMundo",
        data() {
            // Las variables son declaradas en formato JSON dentro de un return
            return {
                nombre: "Juan",
                apellidos: "Solís Torrijos",
                edad: 21,
                miArray: [],
                objeto: {}
            }
        }
    }
</script>

<style >
    h1 {color: blue}
    @import "../assets/css/estilos.css";
</style>

