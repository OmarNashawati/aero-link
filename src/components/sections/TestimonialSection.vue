<script setup>
import ArrowLeftIcon from '@/assets/icons/arrow-left.svg'
import ArrowRightIcon from '@/assets/icons/arrow-right.svg'
import QuoteLeftIcon from '@/assets/icons/quote-left.svg'
import QuoteRightIcon from '@/assets/icons/quote-right.svg'
import { content } from '@/assets/content'
import Tagline from '../ui/Tagline.vue'
import { ref } from 'vue'
const reviews = content.travelerStoriesSection.testimonial

const currentReview = ref(0)

function nextReview() {
  if (currentReview.value < reviews.length - 1) {
    currentReview.value = currentReview.value + 1
  } else {
    currentReview.value = 0
  }
}
function previosReview() {
  if (currentReview.value > 0) currentReview.value = currentReview.value - 1
  else {
    currentReview.value = reviews.length - 1
  }
}
</script>

<template>
  <section class="testimonial-section">
    <Tagline title="Testimonial" />
    <h1 class="title">{{ content.travelerStoriesSection.title }}</h1>
    <p class="subtitle">{{ content.travelerStoriesSection.subtitle }}</p>

    <div class="testimonial-carousel">
      <div class="review-wrap">
        <QuoteLeftIcon class="icon" />
        <p class="review">
          {{ reviews[currentReview].review }}
        </p>
        <QuoteRightIcon class="icon" />
      </div>

      <p class="review-aother">{{ reviews[currentReview].name }}</p>
      <p class="aother-title">{{ reviews[currentReview].title }}</p>
    </div>
    <div class="carousel-navigator">
      <button @click="nextReview"><ArrowLeftIcon /></button>
      <button @click="previosReview"><ArrowRightIcon /></button>
    </div>
  </section>
</template>

<style lang="scss" scoped>
.testimonial-section {
  padding: 4rem;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;

  .title {
    font-size: 2.7rem;
  }

  .subtitle {
    color: var(--text-soft);
    font-size: 1.3rem;
    margin-top: 1rem;
  }

  .testimonial-carousel {
    margin: 2rem 0;

    .review-wrap {
      display: flex;
      gap: 1rem;

      .review {
        font-size: 1.2rem;
        padding: 3rem 0;
        max-width: 600px;
        border-bottom: 1px solid var(--text-soft);
        border-top: 1px solid var(--text-soft);
      }

      .icon {
        width: 50px;
        height: 50px;
        color: var(--text-soft);

        &:nth-child(1) {
          height: fit-content;
          margin-bottom: auto;
        }

        &:nth-child(3) {
          height: fit-content;
          margin-top: auto;
        }
      }
    }

    .review-aother {
      font-weight: 600;
      font-size: 1rem;
      margin-top: 2rem;
      margin-bottom: 0.5rem;
    }

    .aother-title {
      color: var(--text-soft);
    }
  }

  .carousel-navigator {
    display: flex;
    gap: 1rem;
    button {
      border: 1px solid var(--secondary);
      border-radius: 100%;
      padding: 0.5rem;
      background: none;
      cursor: pointer;

      &:hover {
        background: var(--secondary);
        color: var(--on-secondary);
      }
    }
  }
}
</style>
