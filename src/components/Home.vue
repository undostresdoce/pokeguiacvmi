<template>
  <div class="home">
    <h2>Pokeguía by Cvmi</h2>
    <Pokeguia />
    <button @click="logout">Salir</button>
  </div>
</template>

<script>
import { auth } from '../firebase';
import { signOut } from 'firebase/auth';
import { useRouter } from 'vue-router';
import Pokeguia from '../views/Pokeguia.vue';

export default {
  components: { Pokeguia },
  setup() {
    const router = useRouter();
    const logout = async () => {
      await signOut(auth);
      router.push('/login');
    };
    return { logout };
  }
};
</script>

<style scoped>
.home {
  background-image: url('/src/assets/pokeball.jpg');
  background-size: cover;
  background-position: center;
  min-height: 100vh;
  padding: 2rem;
  text-align: center;
  font-family: 'Roboto', sans-serif;
  color: #2a75bb;
}

button {
  margin-top: 2rem;
  background-color: #ffcb05;
  border: none;
  padding: 0.5rem 1rem;
  border-radius: 8px;
  font-weight: bold;
  cursor: pointer;
  box-shadow: 0 2px 5px #3d7dca;
}
</style>
