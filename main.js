
const cardcontainer = document.querySelector("#cardcontainer")
let plants = []
fetch("./data/plants.json")
.then(res=> res.json())
.then(data => 
    {plants = data.plants
    //  console.log(plants);
      displayPlants()
    }
)
.catch(err => console.log(err))

function displayPlants() {
     cardcontainer.innerHTML = ""
    //  console.log(plants);
    plants.forEach(plant => {
          renderPlantCard(plant)
}); 
  
}


function renderPlantCard(plant) {
    let carddiv = document.createElement("div")
    cardcontainer.appendChild(carddiv)
    carddiv.classList.add("card")
    carddiv.style.width = "18rem"
    let img = document.createElement("img")
    img.src = `${plant.image}`
    img.classList.add("card-img-top")
    carddiv.appendChild(img)
    renderCardplantBody(carddiv , plant)
   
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


// ==========fildter functions=============

function filterPlants() {
    
}