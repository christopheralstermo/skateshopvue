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
  },

  
}

</script>

<template>
  <div id="itemsAndPics">
    <div id="theItems">
      <div v-for="(item, index) in items" :key="index">
        <div 
            id="oneItem"
            v-if="index === 0"
            @mouseover="theRotation(theNumbers[index]); ifHover = true"
            @mouseleave="ifHover = false"
            @click="$router.push(`/${item}`)"
        >{{item}}</div>

        <div
            id="oneItem"
            v-else
            @mouseover="theRotation(theNumbers[index]); ifHover = true"
            @click="$router.push(`/${item}`)"
        >{{item}}</div>
      </div>
    </div>
    <div id="thePicture">
      <img v-if="!ifHover" :src="theStartPic" alt="Start">
      <img v-else :src="thePic" alt="Start">
    </div>
  </div>
</template>

<style scoped>
  #itemsAndPics{
    display: flex;
  }

  #theItems{
    margin: 125px; 
  }
  #oneItem{
    align-items: center;
    font-size: 50px;
    width: 200px;
    height: 85px;
    border: solid;
  }
  #oneItem:hover{
    background-color: aqua;
  }
  
  img{
    height: 40%;
    margin: 60% 0 0 10%;
  }

</style>