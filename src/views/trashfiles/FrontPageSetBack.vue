<script>
import femaleSkaterImage from "../images/femaleskate/femaleskate.jpg";
import maleSkaterImage from "../images/maleskate/maleskate.jpg";
import maleSkaterHatImage from "../images/maleskate/maleskatehat.jpg";
import maleSkaterGlassesImage from "../images/maleskate/maleskateglasses.jpg";
import maleSkaterClothesImage from "../images/maleskate/maleskateclothes.jpg";
import maleSkaterShoesImage from "../images/maleskate/maleskateshoes.jpg";
import maleSkaterBoardImage from "../images/maleskate/maleskateboard.jpg";
import FPDropDown from "../components/FrontPageComps/FrontPageDropDown.vue";
import FPItems from "../components/FrontPageComps/FrontPageItems.vue";
import FPImage from "../components/FrontPageComps/FrontPageImage.vue";
export default {
  name: "FrontPage",
  components: {FPDropDown, FPItems, FPImage},
  data() {
    return {
      gender: 'male',
      categories: ['Caps', 'Briller', 'Klær', 'Sko', 'Skateboard'],
      maleSkaterImage: maleSkaterImage,
      maleSkaterHatImage: maleSkaterHatImage,
      maleSkaterGlassesImage: maleSkaterGlassesImage,
      maleSkaterClothesImage: maleSkaterClothesImage,
      maleSkaterShoesImage: maleSkaterShoesImage,
      maleSkaterBoardImage: maleSkaterBoardImage,
      femaleSkaterImage: femaleSkaterImage,
    }
  },
  
  methods: {
    
    theColor(input){
      switch (input){
        case "Caps":
          this.maleSkaterImage = this.maleSkaterHatImage;
          break;
        
        case "Briller":
          this.maleSkaterImage = this.maleSkaterGlassesImage;
          break;
          
        case "Klær":
          this.maleSkaterImage = this.maleSkaterClothesImage
          break;
          
        case "Sko":
          this.maleSkaterImage = this.maleSkaterShoesImage;
          break;
        
        case "Skateboard":
          this.maleSkaterImage = this.maleSkaterBoardImage;
        break;
      }
    },
  },
  
  computed: {
  },
}
</script>

<template>

  <div style="display: flex; place-items: center; font-size: 50px;">
    <div>
      <FPDropDown v-model="gender"/>
      <FPItems 
          :categories="categories" 
          :theColor="theColor"
      />
    </div>

    <div style="display: flex; flex-direction: column; align-items: center; width: 100%;">
      <h1 id="frontPageH1" style="font-size: 100px; margin-bottom: -100px">Skateshop</h1>
      <div id="FrontPageContent">
        <FPImage
            :image2="femaleSkaterImage"
            :image1="maleSkaterImage"
            :model-value="gender"
            style="max-width: 100%;"
        />
      </div>
    </div>
  </div>         
          
    
</template>

<style scoped>


  #FrontPageContent {
    display: flex;
    justify-content: center;
    align-items: center;
    height: 100vh;
    width: 100%;
  }
  
  #theItems{
    font-size: 60px;
  }
  
   
  
  
</style>