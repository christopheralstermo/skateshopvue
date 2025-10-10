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

  <div class="frontPageContainer">
          
      <div class="genderChoiceAndItems">
        <FPDropDown v-model="gender"/>
        <FPItems
            :custom-class="'theItems'"
            :categories="categories" 
            :theColor="theColor"
        />
      </div>
    
    <div class="headerAndImage">
      
      <h1 class="frontPageH1">Skateshop</h1>
      
      <div class="FrontPageContent">
        <FPImage
            :image2="femaleSkaterImage"
            :image1="maleSkaterImage"
            :model-value="gender"
        />
      </div>
      
    </div>
  
  </div>
          
    
</template>

<style scoped>

  body {
    min-width: 700px;
    margin: 0;
    padding: 0;
  }
  

  .frontPageContainer{
    display: grid;
    grid-template-columns: repeat(2, 50%);
  }

  .genderChoiceAndItems{
    margin-left: 30%;
    text-align: center;
    font-size: 60px;
    width: 300px;
  }

  
  .theDropDown{
    font-size: 50px;
    margin: 40px 250px 0px 0;
  }
  
  .frontPageH1{
    font-size: 70px;
    margin-bottom: 30px;
    text-align: left;
  }
  
  :deep(.theItems){
    margin: 35px 0 0 0;
    border: solid;
    height: 100px;
  }
  
  :deep(.theItems):hover{
    background-color: aqua;
    box-shadow: gray 10px 20px 20px 3px;
  }
  
  .skaterImage {
    height: 650px;
    box-shadow: 10px 20px 20px 10px;
  }
  
  

</style>