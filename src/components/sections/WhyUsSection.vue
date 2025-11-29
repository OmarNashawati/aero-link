<script setup>
import ChevronDownIcon from '@/assets/icons/chevron-down.svg'
import ChevronUpIcon from '@/assets/icons/chevron-up.svg'
import { content } from '@/assets/content'
import Tagline from '../ui/Tagline.vue'
const whyUsContent = content.WhyUsSection
</script>

<template>
  <div class="why-us-section">
    <img src="../../assets/images/airplane-6867678_1920.jpg" alt="" />

    <div class="details">
      <Tagline title="Why Chose us" on-dark />

      <h1 class="title">{{ whyUsContent.title }}</h1>

      <div class="features">
        <div class="feature-item" v-for="(item, index) in whyUsContent.features">
          <div class="feature-title">
            <p class="feature-title-text">
              <span>( 0{{ index + 1 }})</span>
              {{ item.title }}
            </p>
            <ChevronDownIcon />
          </div>
          <p class="feature-description">{{ item.description }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.why-us-section {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  background: var(--secondary);
  color: white;
  padding: 2rem;

  @media (max-width: 768px) {
    grid-template-columns: repeat(1, 1fr);
  }

  img {
    display: block;
    width: 100%;
    height: 100vh;
    object-fit: cover;
    border-radius: 0.25rem;
  }

  .details {
    padding: 0 2rem;

    .features {
      .feature-item {
        margin-bottom: 1rem;
        border-bottom: 1px solid var(--text-soft);
        padding-bottom: 1rem;

        &:last-child {
          border-bottom-color: transparent;
        }

        .feature-title {
          display: flex;
          align-items: center;
          justify-content: space-between;
          font-size: 1rem;

          .feature-title-text {
            display: flex;
            align-items: center;
            span {
              color: var(--text-soft);
              font-size: 0.7rem;
              margin-right: 1rem;
            }
          }
        }
        .feature-description {
          color: var(--text-soft);
          padding: 0.25rem 0;
        }
      }
    }
  }
}
</style>
