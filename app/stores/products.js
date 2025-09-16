export const useProductsStore = defineStore("products", {
    state: () => ({
        products: [],
        loading: false,
        error: null
    }),
    getters: {
        productsCount: state => state.products.length,
        singleProduct: state => id => {
            const product = state.products.find(p => p.id === id);
            return product ? product.name : null
        },
    },
    actions: {
        async addProduct(productName) {
            try {
                this.loading = true;
                const response = await $fetch('/api/products', {
                    method: 'POST',
                    body: {
                        name: productName,
                    },
                    headers: {
                        'Content-Type': 'application/json',
                    },
                });
        
                const newProduct = response;
        
                if (newProduct?.id) {
                    await this.fetchProducts();
                } else {
                    this.error = 'Failed to add product';
                }
            } catch (error) {
                console.error(error);
                this.error = 'Error adding product';
            } finally {
                this.loading = false;
            }
        },                
        async fetchProducts() {
            this.loading = true;
            this.error = null;
            try {
                const products = await $fetch('/api/products');
                if (products) {
                    this.products = products; 
                } else {
                    this.error = 'No products found.';
                }
            } catch (err) {
                this.error = err.message || 'Unknown error';
            } finally {
                this.loading = false;
            }
        }
    }
});
