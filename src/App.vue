<template>
  <div>
    <div id="beverage-container">
      <Beverage :isIced="currentTemp === 'Cold'"
      :base="currentBase"
      :creamer="currentCreamer"
      :syrup="currentSyrup"/>

      <!-- Saved recipes: one radio button per beverage in the store -->
      <ul>
        <li>
          <template v-for="bev in beverages" :key="bev.id">
            <label>
              <input
                type="radio"
                name="savedBeverage"
                :id="`r${bev.id}`"
                :checked="currentBeverage?.id === bev.id"
                @change="beverageStore.showBeverage(bev)"
              />
              {{ bev.name }}
            </label>
          </template>
        </li>
      </ul>
    </div>

    <!-- Name input + Make Beverage button -->
    <div>
      <label>
        Name
        <input type="text" v-model="beverageName" placeholder="Beverage name" />
      </label>
      <button @click="beverageStore.makeBeverage(beverageName)">Make Beverage</button>
    </div>

    <ul>
      <li>
        <template v-for="temp in temps" :key="temp">
          <label>
            <input
              type="radio"
              name="temperature"
              :id="`r${temp}`"
              :value="temp"
              v-model="currentTemp"
            />
            {{ temp }}
          </label>
        </template>
      </li>
      <li>
        <template v-for="base in bases" :key="base.id">
          <label>
            <input
              type="radio"
              name="base"
              :id="`r${base.id}`"
              :value="base"
              v-model = "currentBase"
            />
            {{base.name}}
          </label>
        </template>
      </li>
      <li>
        <template v-for="creamer in creamers" :key="creamer.id">
          <label>
            <input
              type="radio"
              name="creamer"
              :id="`r${creamer.id}`"
              :value="creamer"
              v-model = "currentCreamer"
            />
            {{creamer.name}}
          </label>
        </template>
      </li>
      <li>
        <template v-for="syrup in syrups" :key="syrup.id">
          <label>
            <input
              type="radio"
              name="syrup"
              :id="`r${syrup.id}`"
              :value="syrup"
              v-model = "currentSyrup"
            />
            {{syrup.name}}
          </label>
        </template>
      </li>
    </ul>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";
import Beverage from "./components/Beverage.vue";
import { storeToRefs } from "pinia";
import { useBeverageStore } from "./stores/beverageStore";

const beverageStore = useBeverageStore();
const {
  temps,
  currentTemp,
  bases,
  currentBase,
  creamers,
  currentCreamer,
  syrups,
  currentSyrup,
  beverages,
  currentBeverage,
} = storeToRefs(beverageStore);

// What the user is typing in the "Name" box.
// Lives here (not in the store) because it isn't a saved recipe yet.
const beverageName = ref("");

</script>

<style lang="scss">
body,
html {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100%;
  background-color: #6e4228;
  background: linear-gradient(to bottom, #6e4228 0%, #956f5a 100%);
}
ul {
  list-style: none;
}
</style>
