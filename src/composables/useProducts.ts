import { ref, computed, watch } from 'vue'
import type { Product } from '@/types/Product'
import { useAPI } from './useAPI'


const products = ref<Product[]>(JSON.parse(localStorage.getItem('products') || '[]')) //dit zet json tekst formaat products om in object products
const lastSaved = ref<string | null>(null)
const expensiveProduct = ref<Product | null>(null)
const error = ref<string | null>(null)
const loading = ref(false)


watch(products, (latest) => { //dit zet object products om in json tekst formaat
  lastSaved.value = new Date().toLocaleTimeString()
}, { deep: true })

watch(
  () => products.value.find(p => p.price > 1000),
  (foundProduct) => {
    if (foundProduct) {
      expensiveProduct.value = foundProduct
    }
    expensiveProduct.value = null
  }
)

export function useProducts() {
  const { request } = useAPI()
  const hasUnsavedChanges = ref(false)

  const productCount = computed(() => {
    return products.value.length
  })

  const totalValue = computed(() => {
    return products.value.reduce((sum, p) => sum + p.price, 0)
  })

  watch(
    () => totalValue.value,
    (newTotal) => {
      if (newTotal >= 5000)
        console.log('The total value is above $5000')
    }

  )

  watch(products, () => { hasUnsavedChanges.value = true }, { deep: true }) //als products verandert dan gaat unsavedchanges op true

  async function addProduct(name: string, price: number, description: string) {
    if (loading.value) return
    loading.value = true
    error.value = null
    try {

      const created = await request<Product>('/api/products', {
        method: 'POST',
        body: JSON.stringify({ name, price, description, categoryId: 1 }),
      })
      // We'll remove the local products later
      products.value.push(created)
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'An unknown error occurred'
    } finally {
      loading.value = false
    }
  }


  function updateProduct(editingProduct: Product) {
    // Find and update the product
    const product = products.value.find(p => p.id === editingProduct.id)
    if (product) {
      product.name = editingProduct.name
      product.price = editingProduct.price
      product.description = editingProduct.description
      product.category = editingProduct.category
    }
  }

  async function deleteProduct(id: number) {
    if (loading.value) return
    loading.value = true
    error.value = null
    try {

      await request<void>(`/api/products/${id}`, {
        method: 'DELETE',
      })
      // We'll remove the local products later
      products.value = products.value.filter(p => p.id !== id)
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'An unknown erroroccurred'
    } finally {
      loading.value = false
    }
  }


  async function getProduct(id: number) {

    if (loading.value) return
    loading.value = true
    error.value = null
    try {
      return await request<Product>(`/api/products/${id}`)
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'An unknown error occurred'
      return undefined
    } finally {
      loading.value = false
    }
  }



  async function fetchProducts() {

    if (loading.value) return

    loading.value = true;
    error.value = null
    try {
      products.value = await request<Product[]>('/api/products')
    }
    catch (err) {
      error.value = err instanceof Error ? err.message : 'An unknown error occurred'
    }
    finally {
      loading.value = false;
    }


  }

  async function initProduct() {
      await fetchProducts()
  }


  return {
    products,
    productCount,
    totalValue,
    getProduct,
    addProduct,
    updateProduct,
    deleteProduct,
    lastSaved,
    hasUnsavedChanges,
    initProduct,
    loading,
    error
  }
}
