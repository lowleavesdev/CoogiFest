<template>
  <div class="lineup">
    <div class="light light-one"></div>
    <div class="light light-two"></div>

    <h1>COOGIFEST LINEUP</h1>
    <p class="lineup-subtitle">Click an artist for more info</p>

    <div class="lineup-grid">
      <div
        v-for="person in lineup"
        :key="person.name"
        class="lineup-card"
        :class="{ headliner: person.role === 'Headliner' || person.role === 'Coming Soon' }"
        @click="selectedPerson = person"
      >
        <h2>{{ person.name }}</h2>

        <div class="image-frame">
          <img :src="person.image" :alt="person.name" />
        </div>

        <p class="role">{{ person.role }}</p>
      </div>
    </div>

    <div v-if="selectedPerson" class="modal-overlay" @click.self="selectedPerson = null">
      <div :class="['artist-modal', { 'dj-modal': selectedPerson.role === 'DJ' }]">
        <button class="close-btn" @click="selectedPerson = null">×</button>

        <h2>{{ selectedPerson.name }}</h2>

        <img
          :src="selectedPerson.image"
          :alt="selectedPerson.name"
          class="modal-image"
        />

        <p class="modal-role">{{ selectedPerson.role }}</p>
        <p class="bio">{{ selectedPerson.bio }}</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";

const selectedPerson = ref(null);

const lineup = [
  { name: "BALÉ", role: "Artist", image: "/public/bale.jpg", bio: "@lovebalentino"  },
  { name: "Evan Saukam", role: "Artist", image: "/public/evan-saukam.jpg", bio: "@evan_saukam" },
  { name: "HB", role: "Artist", image: "/public/hb.jpg", bio: "@bbygrl0g" },
  { name: "King Coogi", role: "Artist", image: "/public/king-coogi.jpg", bio: "@king.coogi" },
  { name: "[Ken]", role: "Artist", image: "/public/buttercup.jpg", bio: "@sad_kaioken" },
  { name: "Found Honey", role: "Artist", image: "/public/found-honey.jpg", bio: "@foundhoney" },
  { name: "Sensi Molly", role: "Headliner", image: "/public/sensei-molly.jpg", bio: "@s3nsi.molly" },
  { name: "Liv Select", role: "DJ", image: "/public/liv-select.jpg", bio:"@oliviaaa.rayyy"},
  { name: "Shoey Russell", role: "DJ", image: "/public/shoey-russell.jpg", bio:"@shoeyrussell"}, 
  { name: "Slutty", role: "DJ", image: "/public/slutty.jpg", bio:"@djslutty"},
  { name: "Dom J", role: "DJ", image: "/public/dom-j.jpg", bio: "@domj.beats" },
  { name: "Natt Ward", role: "DJ", image: "/public/natt-ward.jpg", bio: "@nattward"},
  { name: "Whip Appeal", role: "DJ", image: "/public/whip-appeal.jpg", bio: "@whipp.appeal" },
  { name: "Trvpgod Papi", role: "Artist", image: "/public/trvpgod-papi.jpg", bio: "@trvpgodpapi" },
  { name: "Fly Guy Rich", role: "Artist", image: "/public/fly-guy-rich.jpg", bio: "@flyguy_richy"},
  { name: "King E", role: "Artist", image: "/public/king-e.jpg", bio: "@1kingethan" },
  { name: "2:19AM", role: "Artist", image: "/public/219am.jpg" , bio: "@219am" },
  { name: "Bella Moon", role: "Artist", image: "/public/bella-moon.jpg", bio: "@lovebellamoon"},
  { name: "Bryant Taylor", role: "Artist", image: "/public/bryant-taylor.jpg", bio: "@bryant_taylorr"},
  { name: "Southside Vic", role: "Headliner", image: "/public/southside-vic.jpg", bio: "@southsidevic"},
  { name: "Burm", role: "DJ", image: "/public/burm.jpg", bio: "@burm615"},
  { name: "A.B Eastwood", role: "DJ", image: "/public/ab-eastwood.jpg", bio:"@a.b.eastwood" },
  { name: "Perc 30", role: "DJ", image: "/public/perc-30.jpg", bio: "@king.coogi" },
  { name: "Eric KIS", role: "Artist", image: "/public/eric-kis.jpg", bio: "@erickeepitsolideric_kis" },
  { name: "Khari-G", role: "Artist", image: "/public/khari-g.jpg", bio: "@khari____" },
  { name: "Intro", role: "Artist", image: "/public/intro.jpg", bio: "@namedintro" },
  { name: "Demo", role: "Artist", image: "/public/demo.jpg" , bio: "@demonotdemo" },
  { name: "CASHMEER", role: "DJ", image: "/public/cashmeer.jpg", bio: "@djcashmeer" },
  { name: "Walt Flames", role: "Artist", image: "/public/walt-flames.jpg", bio: "@waltflames" },
  { name: "Nick Drake", role: "Artist", image: "/public/nick-drake.jpg", bio: "@nickdotdrake" },
  { name: "LA Mike", role: "Headliner", image: "/public/la-mike.jpg", bio: "@l.a.mik" },
  { name: "YG Tut", role: "Headliner", image: "/public/yg-tut.jpg", bio: "@tuthouse" },
  { name: "Khoetry", role: "Artist", image: "/public/khoetry.jpg", bio: "@khoet.ry" },
  { name: "Special Guest", role: "Coming Soon", image: "/public/special-guest.jpg", bio: "@specialguest" }
];
</script>

<style scoped>
.lineup {
  position: relative;
  min-height: 100%;
  padding: 28px;
  overflow: hidden;
  color: white;
  background:
    radial-gradient(circle at top left, rgba(255, 0, 0, 0.35), transparent 35%),
    radial-gradient(circle at bottom right, rgba(0, 255, 255, 0.066), transparent 35%),
    linear-gradient(180deg, #16001f, #050008);
}

.lineup::after {
  content: "";
  position: absolute;
  inset: 0;
  pointer-events: none;
  background: repeating-linear-gradient(
    to bottom,
    rgba(255, 255, 255, 0.04),
    rgba(255, 255, 255, 0.04) 1px,
    transparent 1px,
    transparent 4px
  );
}

.light {
  position: absolute;
  width: 260px;
  height: 260px;
  border-radius: 50%;
  filter: blur(45px);
  opacity: 0.55;
  animation: floatLight 7s ease-in-out infinite alternate;
}

.light-one {
  background: #ff2c2c;
  top: 8%;
  left: 5%;
}

.light-two {
  background: #fffd7d;
  bottom: 5%;
  right: 8%;
  animation-delay: 1.5s;
}

@keyframes floatLight {
  from {
    transform: translateY(0) scale(1);
  }
  to {
    transform: translateY(40px) scale(1.2);
  }
}

.lineup h1 {
  position: relative;
  z-index: 2;
  text-align: center;
  font-size: 44px;
  letter-spacing: 5px;
  color: #d41111;
  text-shadow:
    0 0 8px #000000,
    0 0 22px #7df9ff;
}

.lineup-subtitle {
  position: relative;
  z-index: 2;
  text-align: center;
  color: #fff47d;
  letter-spacing: 2px;
  margin-bottom: 30px;
}

.lineup-grid {
  position: relative;
  z-index: 2;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(185px, 1fr));
  gap: 24px;
}

.lineup-card {
  cursor: pointer;
  text-align: center;
  padding: 16px;
  background: rgba(8, 0, 20, 0.88);
  border: 2px solid #d41111;
  box-shadow:
    0 0 14px rgba(255, 79, 79, 0.85),
    inset 0 0 18px rgba(125, 249, 255, 0.15);
  transform: rotate(-1deg);
  transition: 0.25s ease;
}

.lineup-card:nth-child(even) {
  transform: rotate(1deg);
}

.lineup-card:hover {
  transform: scale(1.06) rotate(0deg);
  box-shadow:
    0 0 26px rgb(255, 79, 79),
    0 0 45px rgba(125, 249, 255, 0.85);
}

.lineup-card.headliner {
  border-color: #fff700;
  box-shadow:
    0 0 18px rgba(255, 247, 0, 0.95),
    0 0 36px rgba(255, 79, 79, 0.8);
}

.lineup-card h2 {
  margin: 0 0 14px;
  color: #fff700;
  font-size: 18px;
  text-transform: uppercase;
  letter-spacing: 2px;
  text-shadow: 0 0 8px #d41111;
}

.image-frame {
  border: 3px solid #ff7d7d;
  padding: 6px;
  background: #000;
}

.image-frame img {
  width: 100%;
  aspect-ratio: 1 / 1;
  object-fit: cover;
  display: block;
  filter: contrast(1.12) saturate(1.35);
}

.role {
  margin-top: 12px;
  color: #ff4f4f;
  font-size: 12px;
  text-transform: uppercase;
  letter-spacing: 2px;
}

.modal-overlay {
  position: fixed;
  inset: 0;
  z-index: 999;
  background: rgba(0, 0, 0, 0.75);
  display: grid;
  place-items: center;
}

.artist-modal {
  position: relative;
  width: min(420px, 90vw);
  padding: 24px;
  text-align: center;
  background: #12001d;
  border: 3px solid #ff4f4f;
  box-shadow:
    0 0 25px #ff4f4f,
    0 0 45px #ffee7d;
}

.close-btn {
  position: absolute;
  top: 8px;
  right: 12px;
  border: none;
  background: transparent;
  color: #fff700;
  font-size: 32px;
  cursor: pointer;
}

.artist-modal h2 {
  color: #fff700;
  text-transform: uppercase;
  letter-spacing: 3px;
}

.modal-image {
  width: 100%;
  max-height: 280px;
  object-fit: cover;
  border: 3px solid #ff7d7d;
  margin: 16px 0;
}

.modal-role {
  color: #ff4f4f;
  text-transform: uppercase;
  letter-spacing: 2px;
}

.modal-bio {
  color: #fff;
  line-height: 1.5;
}
</style>