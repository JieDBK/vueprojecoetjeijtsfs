import { ref, computed } from 'vue'
const token = ref(localStorage.getItem('auth_token') || '')
const userRole = ref(localStorage.getItem('user_role') || '')

export function useAuth() {
    const isLoggedIn = computed(() => !!token.value)
    const isAdmin = computed(() => userRole.value === 'admin')


    async function login(email: string, password: string) {
        const response = await fetch('http://localhost:3000/api/auth/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password }),
        })
        if (!response.ok) {
            throw new Error('Invalid email or password')
        }
        const data = await response.json()
        token.value = data.token
        userRole.value = data.user.role
        localStorage.setItem('auth_token', data.token)
        localStorage.setItem('user_role', data.user.role)
    }

    function logout() {
        token.value = ''
        userRole.value = ''
        localStorage.removeItem('auth_token')
        localStorage.removeItem('user_role')
    }
    return { token, isLoggedIn, isAdmin, login, logout }
}
