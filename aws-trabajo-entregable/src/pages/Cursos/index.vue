<template>
    <div class="cursos">
      <h1 class="title">Cursos</h1>
      <RouterLink class="link" :to="{ path: '/' }">Ir al inicio/dashboard</RouterLink>
  
      <ul class="lista-cursos">
        <li v-for="curso in cursos" :key="curso.id" class="curso-item">
          {{ curso.id }} - {{ curso.titulo }} ({{ curso.estado }})
        </li>
      </ul>
    </div>
</template>

<script setup lang="ts">
import { supabase } from '@/lib/supabaseClient'
import { ref } from 'vue'

const cursos = ref([])

;(async () => {
  const { data, error } = await supabase.from('cursos').select()
  if (error) console.error(error)
  cursos.value = data
})()
</script>

<style scoped>
.cursos {
    background-color: #ffffff;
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
    margin-bottom: 20px;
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

.lista-cursos {
    list-style: none;
    padding: 0;
    margin: 0;
}

.curso-item {
    padding: 10px;
    border: 1px solid #e0e0e0;
    border-radius: 5px;
    margin-bottom: 10px;
    transition: background-color 0.3s, transform 0.3s;
}

.curso-item:hover {
    background-color: #f9f9f9;
    transform: translateY(-2px);
}
</style>
