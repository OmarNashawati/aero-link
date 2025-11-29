<script setup>
import MenuIcon from '@/assets/icons/menu.svg'
import { content } from '@/assets/content'
const navbarContent = content.header
</script>

<template>
  <header>
    <div class="logo">{{ navbarContent.logo }}</div>

    <nav>
      <a v-for="link in navbarContent.navLinks" href="">{{ link }}</a>
    </nav>

    <MenuIcon class="mobile-nav-button" />
  </header>
</template>

<style lang="scss" scoped>
header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: var(--secondary);
  color: var(--on-secondary);
  padding: 0 4rem;
  width: 100%;
  min-height: 60px;

  @media (max-width: 768px) {
    padding: 0 2rem;
  }

  .logo {
    font-weight: 600;
    font-size: 1.2rem;
  }

  nav {
    a {
      color: var(--on-secondary);
      text-decoration: none;
      display: inline-block;
      padding: 1.5rem 24px;
      height: 100%;

      &:hover {
        background: var(--gray-800);
      }

      @media (max-width: 768px) {
        display: none;
      }
    }
  }

  .mobile-nav-button {
    display: none;
    cursor: pointer;

    @media (max-width: 768px) {
      display: block;
    }
  }
}
</style>
