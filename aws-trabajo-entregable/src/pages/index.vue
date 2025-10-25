<template>
    <div class="dashboard">
      <h1 class="title">Dashboard</h1>
      <RouterLink class="link" :to="{ path: '/cursos' }">Ir a cursos</RouterLink>
      <RouterLink class="link" :to="{ path: '/cursos/5' }">Ir al curso 5</RouterLink>
    </div>
</template>

<script setup lang="ts">
</script>

<style scoped>
.dashboard {
    background-color: #f0f4f8;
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
    margin: 10px;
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
