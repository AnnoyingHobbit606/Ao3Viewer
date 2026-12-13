<script setup>
import { RouterLink, RouterView } from 'vue-router'
import HelloWorld from './components/HelloWorld.vue'
</script>

<template>
  <header>
    <div class="wrapper">
   <h1><img alt="Ao3 logo" class="logo" src="@/assets/Archive_of_Our_Own_logo.png" height="50px" />
    AO3 Database Viewer</h1>

      <nav class="main-nav">
         

        <RouterLink to="/">Home</RouterLink>
        <RouterLink to="/about">About</RouterLink>
      </nav>
    </div>
  </header>

  <RouterView />
</template>

<style scoped>


h1 {
  margin-bottom:10px;
}

nav {
  width: 100%;
  font-size: 16px;

}


nav a.router-link-exact-active {
  color: var(--color-text);
}

nav a.router-link-exact-active:hover {
  background-color: transparent;
}

nav a {


  border-left: 1px solid var(--color-border);
}

nav a:first-of-type {
  border: 0;
}

@media (min-width: 1024px) {
  header {
    display: inline;
    place-items: left;
    padding-top: 2rem;
    margin-top: 10px;

  }



 

  nav {
    text-align: left;

    font-size: 1rem;

    padding: 1rem 0;
    margin-top: 1rem;
  }
}
</style>
