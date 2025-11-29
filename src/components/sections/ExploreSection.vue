<script setup>
import { content } from '@/assets/content'
import { ref } from 'vue'
import Tagline from '../ui/Tagline.vue'
import DestinationOfferCard from '../ui/DestinationOfferCard.vue'
import DestinationsFilter from '../ui/DestinationsFilter.vue'

const exploreContnet = content.searchAndBooking
const destenations = content.featuredDestinations
</script>

<template>
  <section class="explore-section">
    <Tagline title="Explore Flights" />
    <p class="title">{{ exploreContnet.title }}</p>

    <div class="search-and-booking">
      <DestinationsFilter />

      <div class="offers">
        <DestinationOfferCard v-for="des in destenations" :des="des" />
      </div>
    </div>
  </section>
</template>

<style lang="scss" scoped>
.explore-section {
  padding: 4rem;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;

  @media (max-width: 768px) {
    padding: 2rem;
  }

  .title {
    font-size: 2.7rem;

    @media (max-width: 768px) {
      font-size: 1.7rem;
    }
  }
}

.search-and-booking {
  margin-top: 2rem;

  .offers {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 1rem;
    margin-top: 2rem;
    width: 100%;
    padding: 1rem;

    @media (max-width: 1000px) {
      grid-template-columns: repeat(2, 1fr);
    }

    @media (max-width: 768px) {
      display: flex;
      flex-direction: column;
      width: 100vw;
    }
  }
}
</style>
