<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router';
import { useAuth } from '@/composables/useAuth';

const router = useRouter()
const {login} = useAuth()
const email = ref<string>('')
const password = ref<string>('')
const error = ref<string>('')
const loading = ref<boolean>(false)

async function handleLogin() {
    loading.value = true
    error.value = ''
    try {
        await login(email.value, password.value)
        await router.push("/products")
    } catch (loginError) {
        error.value = 'Login failed'
    }
    finally {
        loading.value = false
    }
}
</script>"

<template>
    <form @submit.prevent="handleLogin">
        <label for="email">Email:</label>
        <input type="email" id="email" v-model="email">
        <label for="password">Password::</label>
        <input type="password" id="password" v-model="password">
        <button type="submit" :disabled="loading">
            Log-in
        </button>
        <p v-if="error">{{error}}</p>
    </form>
</template>