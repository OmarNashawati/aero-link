<script setup>
import UsersIcon from '@/assets/icons/users.svg'
import RepeatIcon from '@/assets/icons/repeat.svg'
import ArrivalIcon from '@/assets/icons/arrival.svg'
import DepartureIcon from '@/assets/icons/departure.svg'
import RadioButton from '../ui/RadioButton.vue'
import { content } from '@/assets/content'
import { ref } from 'vue'

const airportList = content.airportList.map((airport) => {
  return `${airport.city.split(',')[0]} (${airport.code})`
})

const flightClass = ref('all')
const departureAirport = ref(airportList[0])
const arrivalAirport = ref(airportList[1])
const passengersCountDropdown = ref(false)
const adultsCount = ref(2)
const childCount = ref(0)

function reverseAirports() {
  const temp = departureAirport.value
  departureAirport.value = arrivalAirport.value
  arrivalAirport.value = temp
}
</script>

<template>
  <div class="action-bar">
    <div class="flight-class">
      <RadioButton
        title="All"
        value="all"
        v-model="flightClass"
        @update:model-value="(v) => (flightClass = v)"
      />
      <RadioButton
        title="Econommy"
        value="econommy"
        v-model="flightClass"
        @update:model-value="(v) => (flightClass = v)"
      />
      <RadioButton
        title="Business"
        value="business"
        v-model="flightClass"
        @update:model-value="(v) => (flightClass = v)"
      />
    </div>

    <div class="departure-arrival">
      <div class="select-wrapper">
        <DepartureIcon />
        <select
          class="select-airport --departure"
          name=""
          id=""
          v-model="departureAirport"
          @change=""
        >
          <option v-for="(airport, index) in airportList" :key="index" :value="airport">
            {{ airport }}
          </option>
        </select>
      </div>

      <div class="select-wrapper">
        <ArrivalIcon />
        <select class="select-airport --arrival" name id="" v-model="arrivalAirport">
          <option v-for="(airport, index) in airportList" :key="index" :value="airport">
            {{ airport }}
          </option>
        </select>
      </div>

      <button class="change-airports" @click="reverseAirports">
        <RepeatIcon class="icon" />
      </button>
    </div>

    <div class="date-passengers">
      <input type="date" />

      <div class="passengers-count">
        <div @click="passengersCountDropdown = !passengersCountDropdown">
          <div class="row"><UsersIcon class="icon" /> {{ adultsCount }} Adult</div>
          <div class="row"><UsersIcon class="icon" />{{ childCount }} Child</div>
        </div>
        <div class="drop-down" :class="{ visible: passengersCountDropdown }">
          <p class="passenger-age-title">Adult</p>
          <div class="counter">
            <button @click="adultsCount++">+</button>
            <p>{{ adultsCount }}</p>
            <button @click="adultsCount > 0 ? adultsCount-- : 0">-</button>
          </div>

          <p class="passenger-age-title">Child</p>
          <div class="counter">
            <button @click="childCount++">+</button>
            <p>{{ childCount }}</p>
            <button @click="childCount > 0 ? childCount-- : 0">-</button>
          </div>
        </div>
      </div>
      <button>Search</button>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.action-bar {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-wrap: wrap;
  gap: 0.5rem;
  padding: 1rem;

  @media (max-width: 1000px) {
    flex-wrap: wrap;
  }

  @media (max-width: 768px) {
    flex-direction: column;
  }

  .flight-class {
    display: flex;
    background-color: #f2f2f2;
    border-radius: 35px;
    padding: 0.5rem;

    @media (max-width: 500px) {
      flex-direction: column;
      width: 100%;
    }
  }

  .departure-arrival {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    background-color: #f2f2f2;
    border-radius: 35px;
    padding: 0.5rem;

    @media (max-width: 500px) {
      flex-direction: column;
      width: 100%;
    }

    .select-wrapper {
      display: flex;
      align-items: center;

      @media (max-width: 500px) {
        width: 100%;
      }

      &:nth-child(2) {
        border-left: 1px solid var(--text-soft);
        padding-left: 0.5rem;
        @media (max-width: 768px) {
          border: none;
        }
      }

      .select-airport {
        padding: 1rem 0.5rem;
        border: none;
        background-color: transparent;
        outline: none;

        @media (max-width: 500px) {
          flex: 1;
        }
      }
    }

    .change-airports {
      width: fit-content;
      border-radius: 100%;
      padding: 12px;

      .icon {
        width: 15px;
        height: 15px;
      }
    }
  }

  .date-passengers {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    background-color: #f2f2f2;
    border-radius: 35px;
    padding: 0.5rem;
    cursor: pointer;

    @media (max-width: 500px) {
      width: 100%;
    }

    input[type='date'] {
      border: none;
      background: none;
      outline: none;
      height: 45px;
    }

    .passengers-count {
      position: relative;
      height: 100%;
      border-left: 1px solid var(--text-soft);
      padding-left: 0.5rem;
      display: flex;
      align-items: center;
      flex-direction: column;
      justify-content: space-between;
      gap: 10px;

      .row {
        display: flex;
        gap: 10px;
        .icon {
          width: 15px;
        }
      }

      .drop-down {
        padding: 1rem;
        border-radius: 0.25rem;
        position: absolute;
        background: white;
        box-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3);
        z-index: 99;
        top: 110%;
        left: 0;
        display: none;
        flex-direction: column;
        gap: 0.5rem;

        &.visible {
          display: block;
        }

        .passenger-age-title {
          text-align: start;
        }

        .counter {
          display: flex;
          align-items: center;
          gap: 10px;

          button {
            display: flex;
            align-items: center;
            justify-content: center;
            width: 30px;
            height: 30px;
            border-radius: 100%;
            font-size: 1rem;
          }
        }
      }
    }
  }

  button {
    display: inline-block;
    width: 120px;
    padding: 1rem;
    background-color: var(--secondary);
    color: white;
    border: none;
    outline: none;
    border-radius: 25px;
    cursor: pointer;

    @media (max-width: 768px) {
      width: 100%;
    }

    &:hover {
      opacity: 0.9;
    }
  }
}
</style>
