<template>
  <NavBar />

  <div class="p-10 bold text-xl flex flex-col items-center gap-2">
    <div><strong>TURNO 1:</strong></div>
    <input type="number" placeholder="Valor" class="input input-neutral" v-model="turno1" />

    <div><strong>TURNO 2</strong>:</div>
    <input type="number" placeholder="Valor" class="input input-neutral" v-model="turno2" />

    <div><strong>TURNO 3</strong></div>
    <input type="number" placeholder="Valor" class="input input-neutral" v-model="turno3" />

    <div class="mt-7"><strong>TOTAL:</strong></div>

    <input type="number" placeholder="Valor" class="input input-neutral" :value="total" readonly />

    <button @click="somatoria()" class="btn btn-neutral flex mt-4">Somar</button>
  </div>
</template>

<script setup>
import NavBar from "@/components/NavBar.vue";
import { ref } from "vue";

const turno1 = ref(0);
const turno2 = ref(0);
const turno3 = ref(0);
const total = ref(0);

function somatoria() {
  total.value = turno1.value + turno2.value + turno3.value;
}
</script>
