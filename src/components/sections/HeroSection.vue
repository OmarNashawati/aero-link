<script setup>
import DownArrow from '@/assets/icons/arrow-down.svg'
import { content } from '@/assets/content'

const heroContent = content.heroSection
</script>

<template>
  <section class="hero">
    <img src="../../assets/images/vecteezy_isolated-aircraft-image_47308067.png" alt="" />
    <p class="word-bg">AERO LINK</p>
    <p class="tagline">{{ heroContent.tagline }}</p>
    <h1 class="headline">{{ heroContent.headline }}</h1>
    <p class="subline">{{ heroContent.subline }}</p>
    <img class="bg-image" src="../../assets/images/Asset 2.png" alt="" />

    <button><DownArrow /></button>
  </section>
</template>

<style lang="scss" scoped>
.hero {
  min-height: fit-content;
  background: var(--secondary);
  color: var(--on-secondary);
  text-align: center;
  padding-top: 4rem;
  padding-bottom: 4rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
  z-index: 1;
  position: relative;

  img {
    z-index: 10;
    display: block;
    width: 100%;
    object-fit: cover;
    height: 40%;
  }

  .bg-image {
    position: absolute;
    bottom: 0;
    opacity: 0.04;
    z-index: 1;
  }

  .tagline {
    text-transform: uppercase;
    font-weight: 600;
    color: var(--gray-600);
    font-size: 1rem;
    z-index: 10;
  }

  .headline {
    font-size: 3.5rem;
    max-width: 700px;
    z-index: 10;

    @media (max-width: 768px) {
      font-size: 2rem;
    }
  }

  .subline {
    max-width: 300px;
    color: var(--gray-300);
    z-index: 10;
  }

  button {
    background: var(--gray-800);
    padding: 0.5rem 1rem;
    border-radius: 0.25rem;
    border: none;
    outline: none;
    color: var(--on-secondary);
    margin-top: 1rem;
    cursor: pointer;
    z-index: 10;
  }

  .word-bg {
    position: absolute;
    top: 2rem;
    line-height: 1;
    z-index: 0;
    font-weight: 900;
    font-size: clamp(16px, 15vw, 220px);
    opacity: 0.1;
  }
}
</style>
