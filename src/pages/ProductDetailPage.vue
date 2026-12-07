<script setup lang="ts">
import { useRoute } from 'vue-router'
import { useProducts } from '../composables/useProducts'
import { onMounted, ref } from 'vue'
import type { Product } from '@/types/Product'
const route = useRoute()
const { getProduct, initProduct, error, loading } = useProducts()
 
const productId = Number(route.params.id)
const product = ref<Product | null>(null)

onMounted(async () => {
    await initProduct()
    product.value = await getProduct(productId) ?? null
})
</script>
 
<template>
    <div v-if="loading">Loading...</div>
    <div v-else-if="product">
        <h1>{{ product.name }}</h1>
        <p>Price: ${{ product.price }}</p>
        <p v-if="product.description">{{ product.description }}</p>
        <RouterLink to="/products">← Back to Products</RouterLink>
    </div>
    <div v-else-if="error">
        <h1>Unable to load product</h1>
        <p>{{ error }}</p>
        <RouterLink to="/products">← Back to Products</RouterLink>
    </div>
    <div v-else>
        <h1>Product Not Found</h1>
        <p>No product exists with ID {{ productId }}.</p>
        <RouterLink to="/products">← Back to Products</RouterLink>
    </div>
</template>