<script setup>
const props = defineProps({
  title: String,
  onDark: Boolean,
})
</script>

<template>
  <div class="headline" :class="{ 'on-dark': onDark }">
    <p class="title">
      <slot>• {{ title }}</slot>
    </p>
  </div>
</template>

<style lang="scss" scoped>
.headline {
  display: inline-block;
  font-size: 1.2rem;
  font-weight: 500;
  padding: 1rem;
  border-radius: 50px;
  margin-bottom: 1rem;
  background: white;
  margin-bottom: 1rem;

  &.on-dark {
    color: var(--secondary);
  }

  .title {
    font-size: 1.3rem;
  }
}
</style>
