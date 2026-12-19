<template>
  <Mug>
    <Cold v-if="isIced" />
    <Hot v-else />
    <Contents>
      <template v-slot:top>
        <Creamer :creamer="creamer" />
      </template>
      <template v-slot:mid>
        <Syrup :syrup="syrup" />
      </template>
      <template v-slot:bottom>
        <Base :base="base"/>
      </template>
    </Contents>
  </Mug>
</template>
<script setup lang="ts">
import Contents from "./Contents.vue";
import Mug from "./Mug.vue";
import Syrup from "./Syrup.vue";
import Base from "./Base.vue";
import Creamer from "./Creamer.vue";
import Hot from "./Hot.vue";
import Cold from "./Cold.vue";
import { BaseBeverageType } from "../stores/beverage.ts";
import {SyrupType} from  "../stores/beverage.ts";
import { CreamerType } from "../stores/beverage.ts";

type Props = {
  isIced: boolean;
  base: BaseBeverageType;
  syrup: SyrupType;
  creamer: CreamerType;
};
defineProps<Props>();
</script>
