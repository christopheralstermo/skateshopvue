<script setup lang="ts">
import BoardImport from "./BoardImport"
import {ref} from "vue";
import {useRoute} from "vue-router";

let theFrameNB = ref(0);
let theStartPic = ref(BoardImport.theStart);
let thePic = ref(BoardImport[`theBoardFrame${theFrameNB.value}`])
let ifHover = ref(false);

let targets = ref({
  bearings: 0,
  wheels: 4,
  decks: 9,
  trucks: 10,
  nuts: 26,
  griptape: 27,
});

function changePic(theSign = ""){
  thePic.value = BoardImport[`theBoardFrame${theFrameNB.value}`];
  switch (theSign){
    case "++": theFrameNB.value++; break;
    default: theFrameNB.value--; break;
  }
}

function animateForward(theTarget){
  changePic("++")
  if(theFrameNB.value <= theTarget){
    requestAnimationFrame(() => animateForward(theTarget))
  }
  else{
    theFrameNB.value = theTarget;
  }
}

function animateBackward(theTarget){
  changePic()
  if(theFrameNB.value >= theTarget){
    requestAnimationFrame(() =>animateBackward(theTarget))
  }
  
  if(theFrameNB.value <= 1){
    theFrameNB.value = 0;
  }
}

function theRotation(theTarg){
  if(theFrameNB.value < theTarg){
    animateForward(theTarg);
  }
  else {
    animateBackward(theTarg)
  }
}

</script>

<template>
  <div id="theItems" @click="$router.push(`/testy`)" @mouseover="theRotation(targets.bearings); ifHover = true; console.log(theFrameNB)" @mouseleave="ifHover = false">bearings</div><br><br>
  <div id="theItems" @click="$router.push(`/testy`)" @mouseover="theRotation(targets.wheels); ifHover = true; console.log(theFrameNB)">wheels</div><br><br>
  <div id="theItems" @click="$router.push(`/decks`)" @mouseover="theRotation(targets.decks); ifHover = true ; console.log(theFrameNB)">decks</div><br><br>
  <div id="theItems" @click="$router.push(`/testy`)" @mouseover="theRotation(targets.trucks); ifHover = true; console.log(theFrameNB)">trucks</div><br><br>
  <div id="theItems" @click="$router.push(`/testy`)" @mouseover="theRotation(targets.nuts); ifHover = true; console.log(theFrameNB)">nuts</div><br><br>
  <div id="theItems" @click="$router.push(`/testy`)" @mouseover="theRotation(targets.griptape); ifHover = true; console.log(theFrameNB)">grip</div><br><br>
  <img v-if="ifHover == false" :src="theStartPic" alt="Start">
  <img v-else-if="ifHover == true" :src="thePic" alt="Start">
</template>

<style scoped>
#theItems{
  font-size: 100px;
  border: solid;
  width: 400px;
  height: 150px;
  margin-top: 50px;
}
#theItems:hover{
  background-color: aqua;
}
</style>