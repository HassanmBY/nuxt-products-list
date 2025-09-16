<template>
    <h2>Nos produits</h2>
    <p v-if="productsStore.loading">Loading ...</p>
    
    <ul class="listing" v-if="!productsStore.loading && productsStore.productsCount > 0">
        <li v-for="(product, index) in productsStore.products" :key="product.id">
            <NuxtLink :to="`/products/${product.id}`">{{ product.name }}</NuxtLink>
        </li>
    </ul>

    <h2>Add a product:</h2>
    <form @submit.prevent="handleAddProduct">
        <input type="text" v-model="productName" placeholder="Enter product name" />
        <button>Add product</button>
    </form>

</template>

<script setup>
import { useProductsStore } from '~/stores/products';

const productName = ref('');
const productsStore = useProductsStore();

async function handleAddProduct() {
    await productsStore.addProduct(productName.value);
    productName.value = '';
}

onMounted(async () => {
    await productsStore.fetchProducts();
});

const { data: products, pending, error } = await useAsyncData('products', async () => { 
    const response = await productsStore.fetchProducts(); 
    if(!response.ok){
        throw new Error('Failed to fetch data');
    }

    return response.json();
}
);
</script>
