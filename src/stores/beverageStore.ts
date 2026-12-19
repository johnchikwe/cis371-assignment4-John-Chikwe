import { defineStore } from "pinia";
import tempretures from "../data/tempretures.json"
import bases from "../data/bases.json"
import creamers from '../data/creamers.json'
import syrups from '../data/syrups.json'
import type { BeverageType } from "./beverage";

export const useBeverageStore = defineStore("BeverageStore", {
  state: () => ({
    // ---- 1. The options the user can pick from (loaded from the JSON files) ----
    temps: tempretures,
    bases,
    creamers,
    syrups,

    // ---- 2. What is currently selected (the radio buttons in App.vue) ----
    currentTemp: tempretures[0],
    currentBase: bases[0],
    currentCreamer: creamers[0],
    currentSyrup: syrups[0],

    // ---- 3. Saved recipes (like `users: []` in the UserStore slide) ----
    // Starts empty. makeBeverage() adds to it.
    // `as BeverageType[]` tells TypeScript what kind of items go in the array.
    beverages: [] as BeverageType[],

    // The saved recipe the user most recently picked (none at the start).
    currentBeverage: null as BeverageType | null,
  }),

  actions: {
    // Called when the user clicks "Make Beverage" in App.vue.
    // Saves the current selections as a new recipe.
    makeBeverage(name: string) {
      // Don't save a recipe with no name.
      if (name.trim() === "") return;

      // `this` is the store, so this.currentTemp etc. are the state values.
      const newBeverage: BeverageType = {
        id: `${Date.now()}`, // current time in ms -> unique enough for an id
        name: name.trim(),
        temp: this.currentTemp,
        base: this.currentBase,
        syrup: this.currentSyrup,
        creamer: this.currentCreamer,
      };

      // Step 2: Add it to the saved list (like this.users = ... on the slide).
      this.beverages.push(newBeverage);

      // Step 3: Remember it as the currently shown recipe.
      this.currentBeverage = newBeverage;
    },

    // Called when the user picks a saved recipe in App.vue.
    showBeverage(beverage: BeverageType) {
      // Step 1: Remember which saved recipe is being shown.
      this.currentBeverage = beverage;

      this.currentTemp = beverage.temp;

      // Find the base in this.bases that has the same id as the recipe's base.
      // .find() returns undefined if nothing matches, so check before assigning.
      const base = this.bases.find((b) => b.id === beverage.base.id);
      if (base) {
        this.currentBase = base;
      }

      const creamer = this.creamers.find((c) => c.id === beverage.creamer.id);
      if (creamer) {
        this.currentCreamer = creamer;
      }

      const syrup = this.syrups.find((s) => s.id === beverage.syrup.id);
      if (syrup) {
        this.currentSyrup = syrup;
      }
    },
  },
  persist: true,
});
