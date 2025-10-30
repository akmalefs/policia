<script setup>
const props = defineProps({
  bgColor: {
    type: String,
    default: "#fff",
  },
  textColor: {
    type: String,
    default: "white",
  },

  activePosition: {
    type: String,
    default: "left",
  },
});
</script>

<template>
  <header class="flex flex-col gap-6">
    <h1 :style="{ color: textColor }" class="text-center font-extrabold font-montserrat text-lg">Polícia</h1>

    <div class="flex gap-1 justify-end">
      <template v-if="activePosition === 'left'">
        <div :style="{ backgroundColor: bgColor }" class="w-9 h-3.5 rounded-4xl"></div>
        <div :style="{ backgroundColor: bgColor }" class="w-3.5 h-3.5 bg-white rounded-4xl"></div>
        <div :style="{ backgroundColor: bgColor }" class="w-3.5 h-3.5 bg-white rounded-4xl"></div>
      </template>

      <template v-else-if="activePosition === 'middle'">
        <div :style="{ backgroundColor: bgColor }" class="w-3.5 h-3.5 bg-white rounded-4xl"></div>
        <div :style="{ backgroundColor: bgColor }" class="w-9 h-3.5 rounded-4xl"></div>
        <div :style="{ backgroundColor: bgColor }" class="w-3.5 h-3.5 bg-white rounded-4xl"></div>
      </template>

      <template v-else>
        <div :style="{ backgroundColor: bgColor }" class="w-3.5 h-3.5 bg-white rounded-4xl"></div>
        <div :style="{ backgroundColor: bgColor }" class="w-3.5 h-3.5 bg-white rounded-4xl"></div>
        <div :style="{ backgroundColor: bgColor }" class="w-9 h-3.5 rounded-4xl"></div>
      </template>
    </div>
  </header>
</template>
