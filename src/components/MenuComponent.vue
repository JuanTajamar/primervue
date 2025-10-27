<template>
  <div>
    <ul class="menu-nav">
        <li class="menu-item"><router-link to="/" class="menu-link">Home</router-link></li>
        <li class="menu-item"><router-link to="/cine" class="menu-link">Cine</router-link></li>
        <li class="menu-item"><router-link to="/musica" class="menu-link">Musica</router-link></li>
        <li class="menu-item"><router-link to="/ciclosvida" class="menu-link">Ciclos Vida</router-link></li>
        <li class="menu-item"><router-link to="/directivas" class="menu-link">Directivas</router-link></li>
        <li class="menu-item"><router-link to="/parimpar" class="menu-link">Par e Impar</router-link></li>
        <li class="menu-item"><router-link to="/propiedadconmutada" class="menu-link">Propiedad Conmutada</router-link></li>
        <li class="menu-item"><router-link to="/filters" class="menu-link">Metodos Filters</router-link></li>
    </ul>
  </div>
</template>

<script>
    export default {
        name: "MenuComponent"
    }
</script>


<style>
img {
    width:"150px";
    height: 150px;
}

ul.menu-nav {
    list-style: none;
    margin: 0;
    padding: 0;
    display: flex;
    justify-content: space-around;
    background-color: #333;
    overflow: hidden;
}

li.menu-item {
    color: white;
    margin: 0;
}

li.menu-item a.menu-link {
    display: block;
    color: white;
    text-align: center;
    padding: 14px 20px;
    text-decoration: none;
    transition: background-color 0.3s;
}

li.menu-item a.menu-link:hover {
    background-color: #555;
}

li.menu-item a.menu-link.router-link-active {
    background-color: #04AA6D;
}
</style>
