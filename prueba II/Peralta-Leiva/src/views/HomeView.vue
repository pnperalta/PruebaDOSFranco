<script setup>
const lista= [1,2,3,4,5,6,7,8,9,10];
</script>

<template>
 <h1>Ejercicio 1</h1>
  <p>
      <li v-for="i in lista" :key="i">{{ i }}</li>
  </p>
</template>

<style>
  p {
    text-align: center;
    color: #333;
  }
</style>
