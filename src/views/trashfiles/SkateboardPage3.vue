<script lang="ts">
import BoardImport from "./BoardImport"
export default {
  name: "SkateboardPage",
  data() {
    return {
      items: ["Bearings", "Wheels", "Decks", "Trucks", "Nuts", "Griptape"],
      theFrameNB: 0,
      theStartPic: BoardImport.theStart,
      thePic: BoardImport[`theBoardFrame${this.theFrameNB}`],
      ifHover: false,

      targets: {
        bearings: 0,
        wheels: 4,
        decks: 9,
        trucks: 10,
        nuts: 26,
        griptape: 27,
      },

      theNumbers: [0, 4, 9, 10, 26, 27],
    };
  },

  methods: {

    changePic(theSign = ""){
      this.thePic = BoardImport[`theBoardFrame${this.theFrameNB}`];
      switch (theSign){
        case "++": this.theFrameNB++; break;
        default: this.theFrameNB--; break;
      }
    },
    

    animateForward(theTarget){
      this.changePic("++")
      if(this.theFrameNB <= theTarget){
        requestAnimationFrame(() => this.animateForward(theTarget))
      }
      else{
        this.theFrameNB = theTarget;
      }
    },

    animateBackward(theTarget){
      this.changePic()
      if(this.theFrameNB >= theTarget){
        requestAnimationFrame(() =>this.animateBackward(theTarget))
      }
      if(this.theFrameNB <= 1){
        this.theFrameNB = 0;
      }
    },


    theRotation(theTarg){
      if(this.theFrameNB < theTarg){
        this.animateForward(theTarg);
      }
      else {
        this.animateBackward(theTarg)
      }
    },
    theLog() {
      console.log(Object.keys(this.targets))
    },

  },


}

</script>

<template>
  <div id="theItems" @click="$router.push(`/testy`)" @mouseover="theRotation(0); ifHover = true" @mouseleave="ifHover = false">bearings</div><br><br>
  <div id="theItems" @click="$router.push(`/testy`)" @mouseover="theRotation(4); ifHover = true" >wheels</div><br><br>
  <div id="theItems" @click="$router.push(`/decks`)" @mouseover="theRotation(9); ifHover = true" >decks</div><br><br>
  <div id="theItems" @click="$router.push(`/testy`)" @mouseover="theRotation(10); ifHover = true" >trucks</div><br><br>
  <div id="theItems" @click="$router.push(`/testy`)" @mouseover="theRotation(26); ifHover = true" >nuts</div><br><br>
  <div id="theItems" @click="$router.push(`/testy`)" @mouseover="theRotation(27); ifHover = true">grip</div><br><br>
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