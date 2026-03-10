<script setup>
import { ref } from "vue";
import { db } from "./db";
import { liveQuery } from "dexie";
import { useObservable } from "@vueuse/rxjs"; // Opcional, ou use onMounted

// 1. Criando uma query reativa para listar os registros
const registros = useObservable(liveQuery(() => db.registros.toArray()));

const novoValor = ref(0);
const novaDescricao = ref("");
const tipoMovimentacao = ref("entrada");

// 2. Função para salvar no IndexedDB
async function adicionarRegistro() {
  try {
    await db.registros.add({
      valor: parseFloat(novoValor.value),
      descricao: novaDescricao.value,
      tipo: tipoMovimentacao.value,
      data: new Date().toISOString(),
    });

    // Limpar campos
    novoValor.value = 0;
    novaDescricao.value = "";
    alert("Registro salvo no IndexedDB com sucesso!");
  } catch (error) {
    console.error("Erro ao salvar:", error);
  }
}

// 3. Função para deletar
async function excluirRegistro(id) {
  await db.registros.delete(id);
}
</script>

<template>
  <div class="p-4">
    <h1 class="text-2xl font-bold">Caixa Loja Alfa</h1>

    <div class="flex flex-col gap-2 my-4">
      <input v-model="novaDescricao" placeholder="Descrição" class="border p-2" />
      <input v-model="novoValor" type="number" placeholder="Valor" class="border p-2" />
      <button @click="adicionarRegistro" class="bg-blue-500 text-white p-2 rounded">
        Salvar no Banco Local
      </button>
    </div>

    <ul>
      <li v-for="item in registros" :key="item.id" class="border-b py-2 flex justify-between">
        <span>{{ item.descricao }} - R$ {{ item.valor }}</span>
        <button @click="excluirRegistro(item.id)" class="text-red-500">Excluir</button>
      </li>
    </ul>
  </div>
</template>
