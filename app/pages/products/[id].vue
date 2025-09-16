<template>
    <h2>{{singleProduct}}</h2>
</template>

<script setup>
import { useProductsStore } from '~/stores/products';
const productsStore = useProductsStore();

const route = useRoute();
const id = route.params.id;
const singleProduct = productsStore.singleProduct(+id)
// const singleProduct = computed(()=>productsStore.singleProduct(route.params.id)) Node v22
</script>