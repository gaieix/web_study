<script setup lang="ts">
import './App.css';
import { ref } from 'vue'

interface Post {
  id: number
  userId: number
  title: string
  body: string
}

const posts = ref<Post[]>([])
const isLoading = ref<boolean>(false)
const error = ref<string | null>(null)

const loadPosts = async () => {
  isLoading.value = true
  error.value = null
  posts.value = []

  try {
    const response = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=10')
    if (!response.ok) throw new Error('Ошибка сети')
    const data: Post[] = await response.json()
    posts.value = data
  } catch (err) {
    error.value = (err as Error).message
  } finally {
    isLoading.value = false
  }
}
</script>

<template>
  <div class="app">
    <header class="header">
      <h1>Посты с JSONPlaceholder (Vue + TS)</h1>
      <button @click="loadPosts" :disabled="isLoading">
        {{ isLoading ? 'Загрузка...' : 'Загрузить посты' }}
      </button>
    </header>

    <main class="content">
      <p v-if="error" class="error">Ошибка: {{ error }}</p>

      <p v-if="!isLoading && !error && posts.length === 0" class="hint">
        Нажмите кнопку, чтобы загрузить данные
      </p>

      <article v-for="post in posts" :key="post.id" class="post-card">
        <h3>{{ post.title }}</h3>
        <p>{{ post.body }}</p>
      </article>
    </main>
  </div>
</template>