let plants = []
fetch("./data/plants.json")
.then(res => res.json())
.then(data => 
    {plants = data.plants
    //  console.log(plants);
      displayPlants(plants) 
      statistics(plants)
      triPants(plants)
      
    })
.catch(err => console.log(err))


// plants========== DiplayPlanstsFunction ======
function displayPlants(plants) {
     document.querySelector("#cardcontainer").innerHTML = ""
    //  console.log(plants);  
      plants.forEach(plant => {
          renderPlantCard(plant)
}); 
} 


// ============cardbodycreation==========
function renderPlantCard(plant) {
    let carddiv = document.createElement("div")
    document.querySelector("#cardcontainer").appendChild(carddiv)
    carddiv.classList.add("card")
    carddiv.dataset.id = plant.id
    carddiv.style.width = "18rem"
    ////to show the low stock sing
       if (plant.quantity <= 5) {
    let lowstock = document.createElement("div")
    carddiv.appendChild(lowstock)  
    lowstock.classList.add("bg-danger" , "text-center", "text-white")
    lowstock.textContent = "low Stock"
    }
    let img = document.createElement("img")
    img.src = `${plant.image}`
    img.classList.add("card-img-top")
    carddiv.appendChild(img)
    renderCardplantBody(carddiv , plant)
    console.log(carddiv);
   
}


function renderCardplantBody(carddiv , plant){
      let divbody = document.createElement("div")
      divbody.classList.add("card-body")
      carddiv.appendChild(divbody)
      let div = document.createElement ("div")
      div.classList.add("d-flex" , "justify-content-between" )  
      divbody.appendChild(div)
      let h5 = document.createElement("h5")
      h5.textContent = `${plant.name}`
      div.appendChild(h5)
      let p1 = document.createElement("p")
      p1.textContent = `DH ${plant.price}`
      div.appendChild(p1)
      let p2 = document.createElement("p")
      let p3 = document.createElement("p")
      let p4 = document.createElement("p")
      let p5 = document.createElement("p")
      p2.textContent = `scientific Name : ${plant.scientificName}`
      p3.textContent = `category : ${plant.category}`
      p4.textContent = `watering : ${plant.watering}`
      p5.textContent = `Quantity : ${plant.quantity}`
      divbody.appendChild(p2)
      divbody.appendChild(p3)
      divbody.appendChild(p4)
      divbody.appendChild(p5)
      renderBtns(divbody)     
}
function renderBtns(divbody){
    let div = document.createElement("div")
    div.classList.add("d-flex" , "justify-content-between","gap-3" , "mt-4")
    divbody.appendChild(div)
    let deletebtn = document.createElement("button")
    let editbtn = document.createElement("button")
    deletebtn.classList.add("btn", "btn-danger", "w-50", "rounded-3" )
    editbtn.classList.add("btn" , "btn-primary", "w-50" , "rounded-3")
    deletebtn.textContent = "Delete"
    editbtn.textContent = "Edit"
    deletebtn.id = "deletebtn"
    editbtn.id = "editbtn"
    div.appendChild(deletebtn)
    div.appendChild(editbtn)   
}   

// ==========statistics functions=============

function statistics(plants) {

    let total = plants.reduce((acc, plant) => acc + plant.quantity , 0)
    document.querySelector("#statistics").textContent = total

    let totalprice = plants.reduce((acc, current)=>{
        return acc + current.price * current.quantity
    }, 0)
   document.querySelector("#totalprice").textContent = totalprice  


   let ref = plants.filter((plant) => plant.quantity > 0 ).length
   document.querySelector("#reference").textContent = ref
}

// ============Seasrh function==========
function searshallplants() {
    document.querySelector("#searchinput").addEventListener("input", function(){
    
    let userseasrh = searchinput.value.toLowerCase().trim();
    let searshresult = plants.filter(plant =>  plant.name.toLowerCase().includes(userseasrh) || plant.scientificName.toLowerCase().includes(userseasrh))
    console.log(searshresult);

     displayPlants(searshresult)
})}
searshallplants()


// ==========filter functions=============
function filterPlants() {
    document.querySelector("#Aromatique").addEventListener("click", function(){
     let Aromatiquetype = plants.filter(plant =>{
        return plant.category === "Aromatique"
     })
     console.log(Aromatiquetype);
     displayPlants(Aromatiquetype)
})

    document.querySelector("#fruitier").addEventListener("click", function(){
    let fruitier = plants.filter(plant => plant.category === "Arbre fruitier")
    // console.log(fruitier);
    displayPlants(fruitier)
})  
    document.querySelector("#intérieur").addEventListener("click", function(){
    let intérieur = plants.filter(plant => plant.category === "Plante d'intérieur")
    // console.log(intérieur);
    displayPlants(intérieur)
})
    document.querySelector("#Succulente").addEventListener("click", function(){
    let Succulente = plants.filter(plant => plant.category === "Succulente")
    // console.log(Succulente);
    displayPlants(Succulente)
})
    document.querySelector("#ornementale").addEventListener("click", function(){
    let ornementale = plants.filter(plant => plant.category === "Plante ornementale")
    // console.log(ornementale);
    displayPlants(ornementale)
})
    document.querySelector("#NameAZ").addEventListener("click", function(){
    // console.log(1);
    let sortAtoz = plants.sort((a, b) => {
        return a.name.localeCompare(b.name);
    });
    console.log(sortAtoz);
     displayPlants(sortAtoz)
})}
filterPlants()
// ===========tri functions=========
function triPants(plants) {
    document.querySelector("#NameAZ").addEventListener("click", function(){
    // console.log(1);
    let sortAtoz = plants.sort((a, b) => {
        return a.name.localeCompare(b.name);
    });
    console.log(sortAtoz);
     displayPlants(sortAtoz)
})
   document.querySelector("#sortbyprice").addEventListener("click" , () =>{
      let sortbyprice = plants.sort((a, b) => a.price - b.price);
      displayPlants(sortbyprice)
     
  })
  document.querySelector("#sortbyquantity").addEventListener("click" , () =>{
     let sortbyquantity = plants.sort((a, b) => a.quantity - b.quantity);
    displayPlants(sortbyquantity);
})
}


// =============Validation==================
function Validation() {
    let name = /^[a-zA-Z\s]{3,}$/
    if (!name.test(document.querySelector("#plantname").value.trim())) {
        document.querySelector("#error-plantname").textContent = "Name must be at least 3 chararters"
        return  false
    }
     if (!name.test(document.querySelector("#plantScientname").value.trim())) {
        document.querySelector("#error-plantScientname").textContent = "Scientific Name must be at least 3 chararters"
        // console.log(2)
        return  false
    }
    if (!document.querySelector("#quantity").value.trim() > 1 && document.querySelector("#quantity").value.trim() < 100) {
        document.querySelector("#error-quantity").textContent = "Quntity must between 1 and 100"
        // console.log(3)
        return  false
    }
    if (!document.querySelector("#plantPrice").value.trim() > 0) {
        document.querySelector("#error-Price").textContent = "price must be at least greater than 0"
        // console.log(4)
        return  false
    }
    if (document.querySelector("#plantType").value.trim() === "" ) {
        document.querySelector("#error-plantType").textContent = "chose at least one type"
        // console.log(5)
        return  false
    }
    if (document.querySelector("#plantCategory").value.trim() === "") {
        document.querySelector("#error-plantCategory").textContent = "choose a category"
        // console.log(6)
        return  false
    }
    
}

// =3=========== Ajouter ================
function ajouterPlant() {

 const addplantModal = document.querySelector("#addplantModal")
 const addnewplant = new bootstrap.Modal(addplantModal)
document.querySelector("#modalSaveBtn").addEventListener("click" , (event) => {
       event.preventDefault()
    if (Validation() === false) {
     return 
    }
    const newPlant = {
      id : Date.now(),
      name: document.querySelector("#plantname").value.trim(),
      scientificName: document.querySelector("#plantScientname").value.trim(),
      quantity: Number(document.querySelector("#quantity").value),
      price: Number(document.querySelector("#plantPrice").value),
      watering: document.querySelector("#plantType").value.trim(),
      category: document.querySelector("#plantCategory").value.trim(),
    }
    // console.log(newPlant)
    plants.push(newPlant)
    displayPlants(plants)

    addnewplant.hide()
})   
}
ajouterPlant() 

// =================Suppression==========

document.querySelector("#cardcontainer").addEventListener("click", (e) => {

    if (e.target.classList.contains("btn-danger")) {

        let card = e.target.closest(".card");

        let cardId = card.dataset.id;

        console.log("Activity ID:", cardId);  
         
            card.remove();
        
          
    }
      
})



