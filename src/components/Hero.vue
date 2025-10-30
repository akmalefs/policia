<script setup>
const props = defineProps({
  imageUrl: {
    type: String,
    required: true,
  },
  textColor: {
    type: String,
    default: "white",
  },
  title: {
    type: String,
    default: "Polícia",
  },
  description: {
    type: String,
    default: "Al Servicio de la Seguridad de Estado To serve the community.",
  },
});
</script>

<template>
  <div class="flex flex-col justify-center items-center gap-10 mt-10">
    <img :src="imageUrl" alt="Image" class="w-[300px]" />
    <div class="text-white flex flex-col gap-4 justify-center items-center">
      <h1 :style="{ color: textColor }" class="font-extrabold font-montserrat text-center text-4xl">
        {{ title }}
      </h1>
      <p
        :style="{ color: textColor }"
        class="font-semibold font-montserrat text-lg text-center w-8/12"
      >
        {{ description }}
      </p>
    </div>
  </div>
</template>
