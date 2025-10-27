<template>
    <div>
        <h1>Propieda conmutada</h1>
        <ul>
            <li v-for="game in juegosRojos" :key="game" v-html="game">
            </li>
        </ul>
        <ul>
            <li v-for="game in juegos" :key="game">
                {{ game }}
            </li>
        </ul>
        <label>Número Par o Impar</label>
        <input type="text" v-model="numero">
        <div v-html="evaluarNumero"></div>
        
    </div>
</template>

<script>
    export default {
        name: "PropiedadConmutada",
        computed: {
            evaluarNumero() {
                let numero = this.numero;
                if (numero % 2 === 0) {
                    return "<h1>PAR</h1>"
                } else {
                    return "<h1>IMPAR</h1>"
                }
            },
            // Se escribe un metodo, pero se utiliza como una propiedad
            juegosRojos(){
                var datos = this.juegos;
                var i = 0;
                for (var game of this.juegos) {
                    var juegoRojo = "<span style='color:red'>" + game + "</span>";
                    datos[i] = juegoRojo;
                    i++;
                }
                return datos;
            }
        },
        data() {
            return {
                numero: 0,
                juegos: ["Parchis", "Canicas", "Luz verde, luz roja", "La galleta"]
            }
        }    
    }
</script>

<style>
    #lista{
        display: inline;
        border: solid orange 1px;
        background-color: aquamarine;
        color:chocolate;
        margin: 5px;
        justify-content: center;
    }
</style>