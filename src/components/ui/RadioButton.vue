<script setup>
const props = defineProps(['title', 'value', 'modelValue'])
const emit = defineEmits(['update:modelValue'])
</script>

<template>
  <label class="radio" :for="value" :class="{ selected: modelValue === value }">
    <input
      :id="value"
      type="radio"
      :value="value"
      :checked="value === modelValue"
      @change="emit('update:modelValue', value)"
    />
    <span class="title"> <span v-if="value === modelValue">•</span> {{ title }} </span>
  </label>
</template>

<style lang="scss" scoped>
.radio {
  padding: 1rem 0.7rem;
  min-width: 120px;
  border-radius: 35px;
  font-size: 0.8rem;
  display: inline-block;
  cursor: pointer;

  &.selected {
    background: var(--secondary);
    color: white;
  }

  input[type='radio'] {
    display: none;
  }

  .title {
    font-weight: 600;
  }
}
</style>
