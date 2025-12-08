<template>
  <dialog ref="modalRef" id="modal-page" class="modal modal open">
    <div class="modal-box">
      <h3 class="text-lg font-bold">✅ Resultado!</h3>
      <p class="py-4">O seu rendimento foi de R${{ Number(props.rendimento).toFixed(2) }}</p>
      <div class="modal-action">
        <form method="dialog">
          <button class="btn" @click="closeModal">Fechar</button>
        </form>
      </div>
    </div>
  </dialog>
</template>

<script setup>
import { ref, watch, onMounted } from "vue";
const modalRef = ref(null);

const props = defineProps({
  isOpen: {
    type: Boolean,
    default: false,
  },
  rendimento: { type: [Number, String], required: true },
});

watch(
  () => props.isOpen,
  (newVal) => {
    const dialogElement = modalRef.value;
    if (dialogElement) {
      if (newVal) {
        // Abre o modal de forma modal (bloqueia o resto da tela)
        dialogElement.showModal();
      } else {
        // Fecha o modal
        dialogElement.close();
      }
    }
  }
);

const emit = defineEmits(["close"]);

const closeModal = () => {
  emit("close"); // Avisa o componente pai para definir 'isOpen' como false
};

onMounted(() => {
  modalRef.value.addEventListener("close", closeModal);
});
</script>
