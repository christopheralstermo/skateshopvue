<script setup lang="ts">
import BoardImport from "./BoardImport"
import {ref} from "vue";

let theFrameNB = 0
let theStartPic = ref(BoardImport.theStart);
let thePic = ref(BoardImport[`theBoardFrame${theFrameNB}`])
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
  thePic.value = BoardImport[`theBoardFrame${theFrameNB}`];
  switch (theSign){
    case "++": theFrameNB++; break;
    default: theFrameNB--; break;
  }
}

function animateForward(theTarget){
  changePic("++")
  if(theFrameNB <= theTarget){
    requestAnimationFrame(() => animateForward(theTarget))
  }
  else{
    theFrameNB = theTarget;
  }
}

function animateBackward(theTarget){
  changePic()
  if(theFrameNB >= theTarget){
    requestAnimationFrame(() =>animateBackward(theTarget))
  }
  
  if(theFrameNB <= 1){
    theFrameNB = 0;
  }
}

function theRotation(theTarg){
  if(theFrameNB < theTarg){
    animateForward(theTarg);
  }
  else {
    animateBackward(theTarg)
  }
}

</script>

<template>
  <button @mouseover="theRotation(targets.bearings); ifHover = true" @mouseleave="ifHover = false">bearings</button><br><br>
  <button @mouseover="theRotation(targets.wheels); ifHover = true" >wheels</button><br><br>
  <button @mouseover="theRotation(targets.decks); ifHover = true" >decks</button><br><br>
  <button @mouseover="theRotation(targets.trucks); ifHover = true" >trucks</button><br><br>
  <button @mouseover="theRotation(targets.nuts); ifHover = true" >nuts</button><br><br>
  <button @mouseover="theRotation(targets.griptape); ifHover = true">grip</button><br><br>
  <img v-if="ifHover == false" :src="theStartPic" alt="Start">
  <img v-else-if="ifHover == true" :src="thePic" alt="Start">
</template>

<style scoped>
</style>