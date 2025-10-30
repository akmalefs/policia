<script setup>
const props = defineProps({
  textColor: {
    type: String,
    default: "white",
  },
  leftLink: {
    type: String,
  },
  rightLink: {
    type: String,
  },
});
</script>

<template>
  <footer class="flex justify-between mt-32">
    <router-link
      :to="leftLink"
      :style="{ color: textColor }"
      class="font-semibold font-montserrat text-lg"
      >Saltar</router-link
    >
    <router-link
      :to="rightLink"
      :style="{ color: textColor }"
      class="font-semibold text-lg font-montserrat"
      >Próximo</router-link
    >
  </footer>
</template>
