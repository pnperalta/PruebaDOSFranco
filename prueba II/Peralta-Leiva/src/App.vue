<script setup>
import { RouterLink, RouterView } from 'vue-router'
</script>

<template>
  <header style="display: block;">
    <h1>EJERCICIOS PROGRAMACION</h1>
    <nav style="justify-self: center;">
      <RouterLink to="/">Ejercicio 1</RouterLink>
      <RouterLink to="/ejdos">Ejercicio 2</RouterLink>
      <RouterLink to="/ejtres">Ejercicio 3</RouterLink>
      <RouterLink to="/ejcuatro">Ejercicio 4</RouterLink>
    </nav>
  </header>
  <RouterView />
</template>

<style>
h1 {
  text-align: center;
  color: #333;
  font-size: 260%;
}
body {
  margin-top: 5%;
  background-color: aliceblue;
  font-family: 'Arial', sans-serif;
}
nav {
  display: flex;
  justify-content: center;
  gap: 20px;
  margin-bottom: 2%;
}
</style>