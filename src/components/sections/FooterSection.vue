<script setup>
import { content } from '@/assets/content'
const links = content.footer.links
</script>

<template>
  <footer>
    <div class="main-wrapper">
      <div class="brand">
        <p class="logo">AEROLINK</p>
        <p class="description">
          Lorem ipsum dolor, sit amet consectetur adipisicing elit. Numquam sunt aliquam omnis autem
          .
        </p>
      </div>

      <div class="links">
        <div v-for="group in links" class="links-group">
          <p class="link-group-title">{{ group.title }}</p>
          <a class="link" v-for="link in group.links" href="">{{ link }}</a>
        </div>
      </div>
    </div>

    <div>
      <p>{{ content.footer.copyright }}</p>
    </div>

    <div class="big-word">AEROLINK</div>
  </footer>
</template>

<style lang="scss" scoped>
footer {
  padding: 2rem;
  background: var(--secondary);
  color: var(--on-secondary);

  .main-wrapper {
    display: flex;
    justify-content: space-between;
    gap: 1rem;
    padding-bottom: 2rem;
    margin-bottom: 2rem;
    border-bottom: 1px solid var(--text-soft);

    @media (max-width: 768px) {
      flex-direction: column;
    }

    .brand {
      .logo {
        font-weight: 600;
        font-size: 1.5rem;
      }
      .description {
        width: 200px;
      }
    }

    .links {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 1rem;

      @media (max-width: 768px) {
        display: flex;
        flex-wrap: wrap;
      }

      .links-group {
        min-width: 120px;
        display: flex;
        flex-direction: column;
        .link-group-title {
          font-weight: 600;
        }
        .link {
          color: var(--on-secondary);
          text-decoration: none;
          padding: 8px 0;
          &:hover {
            text-decoration: underline;
          }
        }
      }
    }
  }

  .big-word {
    font-size: clamp(16px, 15vw, 220px);
    font-weight: 900;
    text-align: center;
    opacity: 0.03;
  }
}
</style>
