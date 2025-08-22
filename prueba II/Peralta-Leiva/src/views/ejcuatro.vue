<script setup>
import { ref } from 'vue';
var lista=ref({
    ciudad:"",
    dias:"",
    horario:"",
    temperatura:""
})

var listas=ref([])

function agregar(){
  listas.value.push({ ...lista.value });
    lista.value.ciudad = "",
    lista.value.dias = "",
    lista.value.horario = "",
    lista.value.temperatura = ""
}
</script>

<template>
    <h1>Ejercicio 4</h1>
    <form action="">
        <label for="ciudad" style="margin-right: 1%;">Ciudad</label>
        <input type="text" v-model="lista.ciudad" id="ciudad" style="margin-right: 1%;">
        <label for="dias" style="margin-right: 1%;">Días</label>
        <input type="text" v-model="lista.dias" id="dias" style="margin-right: 1%;">
        <label for="horario" style="margin-right: 1%;">Horario</label>
        <input type="text" v-model="lista.horario" id="horario" style="margin-right: 1%;">
        <label for="temperatura" style="margin-right: 1%;">Temperatura</label>
        <input type="text" v-model="lista.temperatura" id="temperatura" style="margin-right: 1%;">
        <button type="button" @click="agregar()">Agregar</button>
    </form>
    <table>
    <thead>
    <tr>
      <th>Ciudad</th>
      <th>Días</th>
      <th>Horario</th>
      <th>Temperatura</th>
    </tr>
    </thead>
    <tbody>
    <tr v-for="i in listas" :key="i">
      <td>{{ i.ciudad}}</td>
      <td>{{ i.dias }}</td>
      <td>{{ i.horario}}</td>
      <td>{{ i.temperatura }}</td>
    </tr>
    </tbody>
    </table>
</template>


<style>
    form {
        text-align: center;
        color: #333;
        margin-bottom: 2%;
    }
    table {
        width: 50%;
        margin: 0 auto;
        border-collapse: collapse;
        text-align: center;
    }
    th, td {
        border: 1px solid #333;
        padding: 8px;
        color: #333;
    }
    th {
        background-color: #b7c1ce;
    }
    td {
        background-color: #f1f1fa;
    }   
    
</style>