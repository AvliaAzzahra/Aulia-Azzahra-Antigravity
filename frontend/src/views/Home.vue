<template>
  <div class="home-container">
    <h1>Welcome to AntiGravity</h1>
    <p>This is a decoupled Laravel & Vue SPA Skeleton.</p>
    <div class="actions">
      <router-link to="/login" class="btn btn-primary">Login</router-link>
    </div>
  </div>
</template>

<script setup>
</script>

<style scoped>
.home-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 80vh;
  text-align: center;
  animation: fadeIn 0.5s ease-out;
}

h1 {
  font-size: 3rem;
  margin-bottom: 1rem;
  background: -webkit-linear-gradient(45deg, var(--primary-color), var(--secondary-color));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

p {
  font-size: 1.25rem;
  color: var(--text-muted);
  margin-bottom: 2rem;
}

.actions {
  display: flex;
  gap: 1rem;
}
</style>
