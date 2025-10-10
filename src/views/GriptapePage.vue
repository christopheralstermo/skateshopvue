<script lang="ts">
import {defineComponent} from 'vue'

export default {
  name: "GriptapePage",
  
  data() {
    return {
      
      lista: [],
      editLista: [],
      
      theId: 4,
      theBrand: "",
      thePrice: 0,
      theImage: "",
      theDescription: "",
      
      editTheBrand: null,
      editThePrice: null,
      editTheImage: null,
      editTheDescription: null,
    }
  },
  
  methods: {
    
    async theGripGetter(id, eiListe){
      const response = await fetch(`http://localhost:1000/GriptapeApi/${id}`);
      this[eiListe] = await response.json();
    },
    
    
    
    
    async theGripAdder(theBrandy, thePricey, theImgy, theDescy){
      const response = await fetch("http://localhost:1000/GriptapeApi", {
        method: "POST",
        headers: {
          'Content-Type': 'application/json' // Indicate that the body is JSON
        },
        body: JSON.stringify({
          Brand: theBrandy,
          Price: thePricey,
          Image: theImgy,
          Description: theDescy,
        }),
      })
    },
    
    leggtil(){
      if(this.theBrand != "" && this.theDescription != ""){
        this.theGripAdder(this.theBrand, this.thePrice, this.theImage, this.theDescription)
      }
    },
  
    async deleteById(id){
      const response = await fetch(`http://localhost:1000/GriptapeApi/${id}`, {
        method: "DELETE",
        headers: {
          'Content-Type': 'application/json'
        },
      })
    },
    
    async editTask(id,theBrandy, thePricey, theImgy, theDescy){

        const response = await fetch(`http://localhost:1000/GriptapeApi/${id}`, {
          method: "PUT",
          headers: {'Content-Type': 'application/json'},
          body: JSON.stringify({
            Brand: theBrandy,
            Price: thePricey,
            Image: theImgy,
            Description: theDescy,
          }),
        });
    },
    
    
    
    
    
    
    
  },
  
  computed: {},
  
  
}
</script>

<template>
  <input  v-model="theBrand" placeholder="nytt merke"><br>
  <input type="number" v-model="thePrice" placeholder="ny pris"><br>
  <input  v-model="theImage" placeholder="bildet"><br>
  <input  v-model="theDescription" placeholder="beskrivelse"><br>
  <button @click="leggtil">Legg til</button>
  <br>
  <br>
  <input v-model="editTheBrand" type="" placeholder="NavnEdit">
  <input v-model="editThePrice" type="number" placeholder="PrisEdit">
  <input v-model="editTheImage" type="" placeholder="bildet">
  <input v-model="editTheDescription" type="" placeholder="beskrivelse">
  <button @click="editTask(theId, editTheBrand, editThePrice, editTheImage, editTheDescription)">Edit</button>
  <br>
  <br>
  <input type="number" v-model="theId" placeholder="finn id">
  <br>
  <button @click="deleteById(theId)">fjern</button>
  <br>
  <button @click="theGripGetter(theId, 'lista')">klikk for lista</button>
    <div v-for="items in lista">
      {{items}}
    </div>
</template>

<style scoped>

</style>