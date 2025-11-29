<script setup>
import { content } from '@/assets/content'
import Tagline from '../ui/Tagline.vue'

const aboutCountent = content.AboutSection

const title = aboutCountent.title.split(' ')
const titleTextPart = title.slice(0, -1).join(' ')
const titleLastWord = title[title.length - 1]

const subtitle = aboutCountent.subtitle.split(' ')
const subtitleFirstPart = subtitle.slice(0, 4).join(' ')
const subtitleSecondPart = subtitle.slice(4, 7).join(' ')
const subtitleTherdPart = subtitle.slice(7, subtitle.length).join(' ')
</script>

<template>
  <section class="about-us">
    <Tagline title="About Us" />

    <p class="title">
      {{ titleTextPart }}
      <img class="small-img" src="../../assets/images/airplane-6867678_1920.jpg" alt="" />
      {{ titleLastWord }}
    </p>

    <p>
      {{ subtitleFirstPart }}
      <img class="small-img" src="../../assets/images/flight-4516478_1920.jpg" alt="" />
      {{ subtitleSecondPart }}
      <img class="small-img" src="../../assets/images/airplane-6125969_1920.jpg" alt="" />
      {{ subtitleTherdPart }}
    </p>
  </section>
</template>

<style lang="scss" scoped>
.about-us {
  padding: 4rem;
  text-align: center;

  @media (max-width: 768px) {
    padding: 2rem;
  }

  p {
    font-size: 3rem;
    font-weight: 700;
    line-height: 1.4;

    @media (max-width: 768px) {
      font-size: 1.5rem;
    }
  }

  .small-img {
    display: inline-block;
    width: 180px;
    height: 48px;
    object-fit: cover;
    border-radius: 25px;

    @media (max-width: 768px) {
      width: 100px;
      height: 28px;
    }
  }
}
</style>
