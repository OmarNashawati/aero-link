<script setup>
import UpRightIcon from '@/assets/icons/arrow-up-right.svg'

const props = defineProps(['des'])

const images = import.meta.glob('../../assets/images/*.jpg', { eager: true })

function getImage(name) {
  return images[`../../assets/images/${name}`]?.default
}
</script>

<template>
  <div class="card">
    <img :src="getImage(des.image)" alt="" />
    <div class="inner-div">
      <div class="top-div">
        <div>One Way</div>
        <div><UpRightIcon /></div>
      </div>
      <div class="details-div">
        <div>
          <p class="city">{{ des.city }}</p>
          <p class="price">{{ des.price }}</p>
        </div>
        <p class="airports">{{ des.departureAirport }} - {{ des.arrivalAirport }}</p>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.card {
  width: 100%;
  aspect-ratio: 8/9;
  border-radius: 0.5rem;
  overflow: hidden;
  position: relative;

  @media (max-width: 768px) {
    width: 100%;
  }

  img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  .inner-div {
    position: absolute;
    top: 0;
    left: 0;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    width: 100%;
    height: 100%;
    padding: 1rem;

    .top-div {
      display: flex;
      justify-content: space-between;
      div {
        display: flex;
        align-items: center;
        justify-content: center;
        background: white;
        height: 45px;
      }

      div:nth-child(1) {
        width: fit-content;
        padding: 0 1rem;
        border-radius: 25px;
      }

      div:nth-child(2) {
        height: 45px;
        width: 45px;
        border-radius: 100%;
        cursor: pointer;
      }
    }

    .details-div {
      background: white;
      padding: 1rem;
      border-radius: 0.25rem;
      div {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 0.5rem;

        .price {
          color: var(--accent);
          font-size: 1.2rem;
        }
        .city {
          font-size: 1.2rem;
          font-weight: 600;
        }
      }

      .airports {
        width: 100%;
        text-align: start;
      }
    }
  }
}
</style>
