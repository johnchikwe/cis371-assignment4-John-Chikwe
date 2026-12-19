<template>
  <div class="syrup" :style="{backgroundColor:syrup.color}"></div>
</template>

<script setup lang="ts">
  import type { SyrupType } from "../stores/beverage";

  type Props = {
    syrup: SyrupType;
  };
  defineProps<Props>();

</script>

<style lang="scss" scoped>
.syrup {
  transform: translateY(400%);
  background-color: #c6c6c6;
  position: relative;
  width: 100%;
  height: 20%;
  animation: pour-tea 2s 1s forwards;
  z-index: 2;
}
</style>
