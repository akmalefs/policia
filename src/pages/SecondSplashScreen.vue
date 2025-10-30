<script setup>
import MainHeader from "../components/MainHeader.vue";
import Hero from "../components/Hero.vue";
import Footer from "../components/Footer.vue";
import HeroImage from "@/assets/bg-image-2.png";
</script>

<template>
  <div class="max-w-lg mx-auto bg-white min-h-screen px-6">
    <MainHeader bgColor="#010341" textColor="#050354" activePosition="middle" />
    <Hero
      :imageUrl="HeroImage"
      textColor="#050354"
      title="Pánica"
      description="Llámenos lo antes posible si se encuentra en peligro."
    />
    <Footer textColor="#010341" leftLink="/" rightLink="/third-splash-screen" />
  </div>
</template>
