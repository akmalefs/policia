<script setup>
import MainHeader from "../components/MainHeader.vue";
import Hero from "../components/Hero.vue";
import HeroImage from "@/assets/bg-image-3.png";
import MainButton from "@/components/MainButton.vue";
</script>

<template>
  <div class="max-w-lg mx-auto bg-white min-h-screen px-6">
    <MainHeader bgColor="#010341" textColor="#050354" activePosition="right" />
    <Hero
      :imageUrl="HeroImage"
      textColor="#050354"
      title="Necesitas ayuda"
      description="solo llámanos y te ayudaremos. servimos a la gente."
    />
    <MainButton />
  </div>
</template>
