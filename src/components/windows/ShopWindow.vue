<template>
  <div class="shop-window text-content">
    <h1>Shop</h1>
    <p>COOGIFEST MERCH COMING SOON</p>
    <div class="product-grid">
      <article v-for="item in items" :key="item.name" class="product-card">
        <div class="product-image">{{ item.mark }}</div>
        <h2>{{ item.name }}</h2>
        <a v-if="item.link" :href="item.link" target="_blank" class="btn">Get Tickets</a>
        <button v-else class="btn">View</button>
      </article>
    </div>
  </div>
</template>

<script setup>
const items = [
  // { name: 'Festival Tee', mark: 'T1' },
  // { name: 'Poster', mark: 'P1' },
  // { name: 'Pass', mark: 'VIP' },
  { name: 'Tickets', mark: '🎫', link: 'https://posh.vip/e/coogifest-2026' },
]
</script>
