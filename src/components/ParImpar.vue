<template>
  <div>
    <label>Introduzca un numero: </label>
    <input type="text" v-model="numero">
    <h3 v-if="numero % 2 === 0" style="color:green">PAR</h3>
    <h3 v-else-if="numero % 2 !== 0" style="color:red">IMPAR</h3>
    <button @click="generarRandom()">Generar número</button>
  </div>
</template>

<script>
export default {
    name: "ParImpar",
    data() {
        return{
            numero: 0
        }
    }, methods: {
      generarRandom() {
        this.numero = parseInt((Math.random() *50) + 1)
      }
    }

}
</script>
