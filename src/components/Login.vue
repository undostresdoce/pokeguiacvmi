<template>
  <div class="login">
    <h2>Bienvenido a la Pokeguía</h2>
    <input v-model="email" placeholder="Correo" />
    <input v-model="password" type="password" placeholder="Contraseña" />
    <button @click="login">Acceder</button>
  </div>
</template>

<script>
import { auth } from '../firebase';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { useRouter } from 'vue-router';
import { ref } from 'vue';

export default {
  setup() {
    const email = ref('');
    const password = ref('');
    const router = useRouter();

    const login = async () => {
      try {
        await signInWithEmailAndPassword(auth, email.value, password.value);
        router.push('/home');
      } catch {
        alert('Credenciales incorrectas');
      }
    };

    return { email, password, login };
  }
};
</script>

<style scoped>
.login {
  background-image: url('/src/assets/pokeball.jpg');
  background-size: cover;
  background-position: center;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  font-family: 'Roboto', sans-serif;
  color: #2a75bb;
}

input {
  margin: 0.5rem;
  padding: 0.5rem;
  border: 2px solid #2a75bb;
  border-radius: 8px;
  width: 250px;
}

button {
  background-color: #ffcb05;
  border: none;
  padding: 0.5rem 1rem;
  border-radius: 8px;
  font-weight: bold;
  cursor: pointer;
  box-shadow: 0 2px 5px #3d7dca;
}
</style>
