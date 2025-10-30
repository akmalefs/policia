<script setup>
import MainHeader from "../components/MainHeader.vue";
import Hero from "../components/Hero.vue";
import Footer from "../components/Footer.vue";
import HeroImage from "@/assets/bg-image.png";
</script>

<template>
  <div class="max-w-lg mx-auto bg-[#010341] min-h-screen px-6">
    <MainHeader />
    <Hero :imageUrl="HeroImage" />
    <Footer leftLink="/" rightLink="/second-splash-screen" />
  </div>
</template>
