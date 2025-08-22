<script setup>
import { ref } from 'vue';
const lista= ref([
    { ciudad: 'San Francisco', dias: '13/06/2025', horario: '20:00 hs', temperatura: '10°' },
    { ciudad: 'Roma', dias: '17/06/2025', horario: '15:00 hs', temperatura: '25°' },
    { ciudad: 'Ushuaia', dias: '22/06/2025', horario: '04:00 hs', temperatura: '-5°C' },
    { ciudad: 'Brasil', dias: '28/06/2025', horario: '07:00 hs', temperatura: '15°' },
    { ciudad: 'México', dias: '02/07/2025', horario: '12:00 hs', temperatura: '28°' },
    { ciudad: 'Antártida', dias: '10/07/2025', horario: '20:00 hs', temperatura: '-7°' },
    { ciudad: 'Mendoza', dias: '12/07/2025', horario: '23:00 hs', temperatura: '-1°' },
]);
</script>

<template>
    <h1>Ejercicio 3</h1>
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
    <tr v-for="i in lista" :key="i">
      <td>{{ i.ciudad}}</td>
      <td>{{ i.dias }}</td>
      <td>{{ i.horario}}</td>
      <td>{{ i.temperatura }}</td>
    </tr>
    </tbody>
  </table>
</template>

<style>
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
        background-color: #f2f2f2;
    }
</style>