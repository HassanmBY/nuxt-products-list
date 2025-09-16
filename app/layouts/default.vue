<template>
    <div class="page">
        <header>
            <h1>Titre Nuxt</h1>
            <nav class="nav">
                <NuxtLink to="/">Accueil</NuxtLink>    
                <NuxtLink to="/about">About</NuxtLink>    
                <NuxtLink to="/products">Products</NuxtLink>    
            </nav>
        </header>
        <main>
            <slot />
        </main>
        <footer>
            &copy; Hassan Mirza - 2025
        </footer>
    </div>
</template>

<style scoped>
.nav {display: flex; flex-direction: row; gap: 1rem;}

</style>