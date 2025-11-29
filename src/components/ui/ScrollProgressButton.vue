<script setup>
import UpArrowIcon from '@/assets/icons/arrow-up.svg'
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'

const RADIUS = 22
const CIRCUMFERENCE = 2 * Math.PI * RADIUS

const documentHeight = document.documentElement.scrollHeight
const windowHeight = ref(document.documentElement.clientHeight)
const currentScroll = ref(window.pageYOffset)

const scrollPercentage = computed(
  () => (currentScroll.value * 100) / (documentHeight - windowHeight.value),
)

const strokeDashoffset = computed(
  () => CIRCUMFERENCE - (scrollPercentage.value / 100) * CIRCUMFERENCE,
)

const showButton = ref(currentScroll.value >= 200)

const updateWindowHeight = () => {
  windowHeight.value = document.documentElement.clientHeight
}

const updateCurrentScroll = () => {
  currentScroll.value = window.pageYOffset
  console.log(scrollPercentage.value)
}

const moveToTop = () => {
  window.scrollTo(0, 0)
}

onMounted(() => {
  document.addEventListener('scroll', updateCurrentScroll)
  document.addEventListener('resize', updateWindowHeight)
})

onBeforeUnmount(() => {
  document.removeEventListener('scroll', updateCurrentScroll)
  document.removeEventListener('resize', updateWindowHeight)
})
</script>

<template>
  <button class="scroll-progress-button" @click="moveToTop">
    <svg class="progress-ring" width="50" height="50">
      <circle class="progress-ring__track" cx="25" cy="25" r="22"></circle>
      <circle
        class="progress-ring__segment"
        cx="25"
        cy="25"
        r="22"
        :style="{ strokeDashoffset: strokeDashoffset }"
      ></circle>
    </svg>
    <UpArrowIcon />
  </button>
</template>

<style lang="scss" scoped>
.scroll-progress-button {
  position: fixed;
  bottom: 20px;
  right: 20px;
  width: 50px;
  height: 50px;
  border: none;
  background: var(--secondary);
  color: var(--on-secondary);
  border-radius: 100%;
  cursor: pointer;
  padding: 0;
  z-index: 101;
}

.progress-ring {
  transform: rotate(-90deg);
  position: absolute;
  top: 0;
  left: 0;
}

.progress-ring__track {
  fill: none;
  stroke: #ddd; /* Light color for the background track */
  stroke-width: 3px;
}

.progress-ring__segment {
  fill: none;
  stroke: #007bff; /* Accent color for the progress */
  stroke-width: 3px;
  /* Use the JavaScript constant here to define the full length of the stroke */
  stroke-dasharray: 138.23px; /* (Based on Circumference: 2 * 3.14159 * 22 ≈ 138.23) */
  transition: stroke-dashoffset 0.3s linear; /* Smooth animation */
  stroke-linecap: round;
}

.button-content {
  /* Center the arrow icon over the SVG */
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #007bff; /* Button background */
  border-radius: 50%;
  color: white;
  z-index: 10;
}
</style>
