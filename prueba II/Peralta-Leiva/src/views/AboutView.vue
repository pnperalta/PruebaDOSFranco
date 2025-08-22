<script setup>
import { ref } from 'vue';
const lista= ref([]);
const alumno= ref('');
</script>
<template>
    <h1>Ejercicio 2</h1>
    <form action="">
      <label for="alumno" style="margin-right: 1%;">Ingrese un alumno</label>
      <input type="text" v-model="alumno" id="alumno" style="margin-right: 1%;">
      <button type="button" @click="lista.push(alumno); alumno=''">Agregar</button>
    </form>
    <p>
        <li v-for="i, in lista" :key="i">{{ i }}</li>
    </p> 
</template>

<style>
  form {
    text-align: center;
    color: #333;
    margin-bottom: 2%;
  }
</style>


