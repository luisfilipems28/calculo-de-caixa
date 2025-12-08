<template>
  <NavBar />

  <div class="p-10 bold text-xl flex flex-col items-center gap-2">
    <div><strong>TURNO 1:</strong></div>
    <input type="number" placeholder="Valor" class="input input-neutral" v-model="turno1" />

    <div><strong>TURNO 2</strong>:</div>
    <input type="number" placeholder="Valor" class="input input-neutral" v-model="turno2" />

    <div><strong>TURNO 3</strong></div>
    <input type="number" placeholder="Valor" class="input input-neutral" v-model="turno3" />

    <button @click="somatoria()" class="btn btn-neutral flex mt-4">Somar</button>
    <!--O modal vai dar a visualização do Resultado gerado-->
    <ModalPage :is-open="ModalOpen" :rendimento="total" @close="fecharModal" />
  </div>
</template>

<script setup>
import NavBar from "@/components/NavBar.vue";
import ModalPage from "./ModalPage.vue";
import { ref } from "vue";

const turno1 = ref(null);
const turno2 = ref(null);
const turno3 = ref(null);
const total = ref(null);

function somatoria() {
  const resultado = Number(turno1.value) + Number(turno2.value) + Number(turno3.value);

  if (resultado <= 0) {
    // Se o resultado for inválido, exibe um alerta e NÃO abre o modal
    alert("Houve algo erro, tente novamente. O total deve ser maior que zero.");
    total.value = 0;
    ModalOpen.value = false;
  } else {
    // 2. Se a validação for OK, atualiza o total e abre o modal
    total.value = resultado;
    ModalOpen.value = true;
    console.log(`O seu rendimento foi de R$${total.value}`);
  }
}

const ModalOpen = ref(false);

const fecharModal = () => {
  ModalOpen.value = false;
};
</script>
