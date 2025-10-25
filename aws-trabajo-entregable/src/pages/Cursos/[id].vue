<template>
    <div class="curso">
      <h1 class="title">Curso número {{ route.params.id }}</h1>
      <RouterLink class="link" :to="{ path: '/' }">Ir al inicio/dashboard</RouterLink>
    </div>
</template>

<script setup lang="ts">
import { useRoute } from 'vue-router'

const route = useRoute()
</script>

<style scoped>
.curso {
    background-color: #f9f9f9;
    padding: 20px;
    border-radius: 8px;
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
    text-align: center;
}

.title {
    color: #333;
    font-size: 2rem;
    margin-bottom: 20px;
}

.link {
    display: inline-block;
    padding: 10px 15px;
    color: #ffffff;
    background-color: #007bff;
    border-radius: 5px;
    text-decoration: none;
    transition: background-color 0.3s;
}

.link:hover {
    background-color: #0056b3;
}
</style>
