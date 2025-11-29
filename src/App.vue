<script setup>
import { onMounted } from 'vue'
import AboutSection from './components/sections/AboutSection.vue'
import ExploreSection from './components/sections/ExploreSection.vue'
import FooterSection from './components/sections/FooterSection.vue'
import HeroSection from './components/sections/HeroSection.vue'
import TestimonialSection from './components/sections/TestimonialSection.vue'
import WhyUsSection from './components/sections/WhyUsSection.vue'
import Navbar from './components/ui/Navbar.vue'
</script>

<template>
  <Navbar />

  <main>
    <HeroSection />
    <AboutSection />
    <ExploreSection />
    <WhyUsSection />
    <TestimonialSection />
    <FooterSection />
    <!-- <ScrollProgressButton /> -->
  </main>
</template>

<style lang="scss" scoped></style>
