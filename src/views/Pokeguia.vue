<template>
  <div class="pokeguia">
    <input v-model="pokemonName" placeholder="Buscar Pokémon" />
    <button @click="fetchPokemon">Buscar</button>

    <div v-if="pokemonData">
      <h3>{{ pokemonData.name.toUpperCase() }}</h3>
      <img :src="pokemonImage" alt="Foto del Pokémon" />
      <div class="info">
        <div>
          <h4>Movimientos</h4>
          <ul>
            <li v-for="move in pokemonMoves" :key="move">{{ move }}</li>
          </ul>
        </div>
        <div>
          <h4>Habilidades</h4>
          <ul>
            <li v-for="ability in pokemonAbilities" :key="ability">{{ ability }}</li>
          </ul>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import axios from 'axios';
import { ref, computed, onMounted } from 'vue';

export default {
  setup() {
    const pokemonName = ref('pikachu');
    const pokemonData = ref(null);

    const fetchPokemon = async () => {
      try {
        const response = await axios.get(`https://pokeapi.co/api/v2/pokemon/${pokemonName.value.toLowerCase()}`);
        pokemonData.value = response.data;
      } catch {
        alert('Pokémon no encontrado');
      }
    };

    onMounted(fetchPokemon);

    const pokemonImage = computed(() => pokemonData.value?.sprites?.front_default || '');
    const pokemonMoves = computed(() => pokemonData.value?.moves?.map(m => m.move.name) || []);
    const pokemonAbilities = computed(() => pokemonData.value?.abilities?.map(a => a.ability.name) || []);

    return {
      pokemonName,
      fetchPokemon,
      pokemonData,
      pokemonImage,
      pokemonMoves,
      pokemonAbilities
    };
  }
};
</script>

<style scoped>
.pokeguia {
  background-color: rgba(255, 255, 255, 0.85);
  padding: 2rem;
  border-radius: 12px;
  box-shadow: 0 0 10px #3d7dca;
  font-family: 'Roboto', sans-serif;
  max-width: 700px;
  margin: auto;
  text-align: center;
}

input {
  padding: 0.5rem;
  border: 2px solid #2a75bb;
  border-radius: 8px;
  margin-bottom: 1rem;
  width: 60%;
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

img {
  margin: 1rem 0;
  width: 150px;
}

.info {
  display: flex;
  justify-content: space-around;
  gap: 2rem;
}

ul {
  list-style: none;
  padding: 0;
}

li {
  background-color: #e0e0e0;
  margin: 0.3rem 0;
  padding: 0.3rem;
  border-radius: 6px;
  font-size: 0.9rem;
}
</style>
