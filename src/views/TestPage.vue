
<template>

  <table>
    <input v-model="theId" type="number" min="1" :max="itemsList.length" placeholder="input til test-tabellen">
    <tr>
      <th>Her er lista mi</th>
    </tr>
    <tr v-for="item in items">
      <td>{{ item }}</td>
    </tr>
    <button @click="showAllData">Knapp for visning av alt</button>
    <button @click="showOneData(theId)">Knapp for visning av enkel</button>
  </table>
  <br>
  <input v-model="theId" type="number" placeholder="Velg id"><br>
  <input v-model="theNewInput" type="text" placeholder="Endre inputten her" required>
  <button @click="editData(theId, theNewInput)">Endre</button>
  <button @click="addData(theNewInput)">Legg til</button>
  <button @click="deleteData(theId)">Slett</button>



</template>

<script setup lang="ts">
  import {onMounted, ref} from "vue";

  let items = ref([]);
  let itemsList = ref([]);
  let theId = ref(1);
  let theNewInput = ref("");

  async function showAllData(){
  const response = await fetch("http://localhost:1000/TestApi/0");
  items.value = await response.json()
  }

  async function showOneData(id){
  const response = await fetch(`http://localhost:1000/TestApi/${id}`);
  items.value = await response.json();
  }

  async function addData(newInput){
  const response = fetch(`http://localhost:1000/TestApi/`,{
  method: "POST",
  body: JSON.stringify({
  Input: newInput
  }),
  headers: {'Content-Type': 'application/json;charset=UTF-8',},
  })
  showAllData();
  }
  async function editData(id, newInput){
  console.log("value: " + newInput + "id: " + id)
  const response = fetch(`http://localhost:1000/TestApi/${id}`,{
  method: "PUT",
  body: JSON.stringify({
  Id: id,
  Input: newInput
  }),
  headers: {'Content-Type': 'application/json;charset=UTF-8',},
  })
  showAllData();
  }

  async function deleteData(id){
  const response = await fetch(`http://localhost:1000/TestApi/${id}`,{
  method: "DELETE",
  headers: {'Content-Type': 'application/json;charset=UTF-8',},
  })
  }

  async function updateItemsList() {
  try {
  const response = await fetch("http://localhost:1000/TestApi/0");
  if (response.ok) {
  itemsList.value = await response.json();
  }else {
  throw new Error("det er feil her")
  }
  } catch (error) {
  console.log("Lista er tåmm..");
  console.log(error.message);
  itemsList.value = [];
  }
  }

  onMounted(updateItemsList);

</script>



<style scoped>
.logo {
  height: 6em;
  padding: 1.5em;
  will-change: filter;
  transition: filter 300ms;
}
.logo:hover {
  filter: drop-shadow(0 0 2em #646cffaa);
}
.logo.vue:hover {
  filter: drop-shadow(0 0 2em #42b883aa);
}

table, td, tr{
  margin: 20px 0 0 0;
  border: solid;
  border-collapse: collapse;
}

</style>