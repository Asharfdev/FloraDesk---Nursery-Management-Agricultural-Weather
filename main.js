

const addplantModal = document.querySelector("#addplantModal")
const modal = new bootstrap.Modal(addplantModal)
let plants = []
const fetchplanatsdata = async () => {
    try {
        const response = await fetch("./data/plants.json")
        const data = await response.json();
        plants = data.plants
        // console.log(plants);
        //  =======calling my fuctions here=====
        displayPlants(plants)
        statistics(plants)
        triPants(plants)
    } catch (error) { console.error(error); }
}
fetchplanatsdata()

// fetch("./data/plants.json")
// .then(res => res.json())
// .then(data => 
//     {plants = data.plants
//     //  console.log(plants);
//       displayPlants(plants) 
//       statistics(plants)
//       triPants(plants)

//     })
// .catch(err => console.log(err))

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
        lowstock.classList.add("bg-danger", "text-center", "text-white")
        lowstock.textContent = "low Stock"
    }
    let img = document.createElement("img")
    img.src = `${plant.image}`
    img.classList.add("imgstyle")
    carddiv.appendChild(img)
    renderCardplantBody(carddiv, plant)


}
function renderCardplantBody(carddiv, plant) {
    let divbody = document.createElement("div")
    divbody.classList.add("card-body")
    carddiv.appendChild(divbody)
    let div = document.createElement("div")
    div.classList.add("d-flex", "justify-content-between")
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
function renderBtns(divbody) {
    let div = document.createElement("div")
    div.classList.add("d-flex", "justify-content-between", "gap-3", "mt-4")
    divbody.appendChild(div)
    let deletebtn = document.createElement("button")
    let editbtn = document.createElement("button")
    deletebtn.classList.add("btn", "btn-danger", "w-50", "rounded-3")
    editbtn.classList.add("btn", "btn-primary", "w-50", "rounded-3")
    deletebtn.textContent = "Delete"
    editbtn.textContent = "Edit"
    deletebtn.id = "deletebtn"
    editbtn.id = "editbtn"
    div.appendChild(deletebtn)
    div.appendChild(editbtn)
}

// ==========statistics functions=============

function statistics(plants) {

    let total = plants.reduce((acc, plant) => acc + plant.quantity, 0)
    document.querySelector("#statistics").textContent = total

    let totalprice = plants.reduce((acc, current) => {
        return acc + current.price * current.quantity
    }, 0)
    document.querySelector("#totalprice").textContent = "MAD " + totalprice


    let ref = plants.filter((plant) => plant.quantity > 0).length
    document.querySelector("#reference").textContent = ref
}

// ============Seasrh function==========
function searshallplants() {
    document.querySelector("#searchinput").addEventListener("input", function () {

        let userSeasrh = document.getElementById("searchinput").value.toLowerCase().trim();

        if (userSeasrh !== "") {

            let searshresult = plants.filter(plant =>
                plant.name.toLowerCase().includes(userSeasrh) ||
                plant.scientificName.toLowerCase().includes(userSeasrh)
            );
            if (searshresult.length > 0) {
                document.getElementById("error-plantsearsh").textContent = "";
                displayPlants(searshresult);

            } else {
                document.getElementById("error-plantsearsh").textContent = "please try another search";
                displayPlants([]);
            }

        } else {
            document.getElementById("error-plantsearsh").textContent = "";
            displayPlants(plants);
        }
    })
}
searshallplants()


// ========== partie de fildter=============
function filterPlants() {
    document.querySelector("#Aromatique").addEventListener("click", function () {
        let Aromatiquetype = plants.filter(plant => {
            return plant.category === "Aromatique"
        })
        console.log(Aromatiquetype);
        displayPlants(Aromatiquetype)
    })

    document.querySelector("#fruitier").addEventListener("click", function () {
        let fruitier = plants.filter(plant => plant.category === "Arbre fruitier")
        // console.log(fruitier);
        displayPlants(fruitier)
    })
    document.querySelector("#intérieur").addEventListener("click", function () {
        let intérieur = plants.filter(plant => plant.category === "Plante d'intérieur")
        // console.log(intérieur);
        displayPlants(intérieur)
    })
    document.querySelector("#Succulente").addEventListener("click", function () {
        let Succulente = plants.filter(plant => plant.category === "Succulente")
        // console.log(Succulente);
        displayPlants(Succulente)
    })
    document.querySelector("#ornementale").addEventListener("click", function () {
        let ornementale = plants.filter(plant => plant.category === "Plante ornementale")
        // console.log(ornementale);
        displayPlants(ornementale)
    })
    document.querySelector("#NameAZ").addEventListener("click", function () {
        // console.log(1);
        let sortAtoz = plants.sort((a, b) => {
            return a.name.localeCompare(b.name);
        });
        console.log(sortAtoz);
        displayPlants(sortAtoz)
    })
}
filterPlants()
// ===========paartie de tri ==========
function triPants(plants) {
    document.querySelector("#NameAZ").addEventListener("click", function () {
        // console.log(1);
        let sortAtoz = plants.sort((a, b) => {
            return a.name.localeCompare(b.name);
        });
        console.log(sortAtoz);
        displayPlants(sortAtoz)
    })
    document.querySelector("#sortbyprice").addEventListener("click", () => {
        let sortbyprice = plants.sort((a, b) => a.price - b.price);
        displayPlants(sortbyprice)

    })
    document.querySelector("#sortbyquantity").addEventListener("click", () => {
        let sortbyquantity = plants.sort((a, b) => a.quantity - b.quantity);
        displayPlants(sortbyquantity);
    })
}


// =============Validation==================
function Validation() {
    let name = /^[a-zA-Z\s]{3,}$/
    if (!name.test(document.querySelector("#plantname").value.trim())) {
        document.querySelector("#error-plantname").textContent = "Name must be at least 3 chararters"
        return false
    }
    if (!name.test(document.querySelector("#plantScientname").value.trim())) {
        document.querySelector("#error-plantScientname").textContent = "Scientific Name must be at least 3 chararters"
        // console.log(2)
        return false
    }
    if (!document.querySelector("#quantity").value > 10 && document.querySelector("#quantity").value < 100) {
        document.querySelector("#error-quantity").textContent = "Quntity must between 1 and 100"
        // console.log(3)
        return false
    }
    if (!document.querySelector("#plantPrice").value.trim() > 0) {
        document.querySelector("#error-Price").textContent = "price must be at least greater than 0"
        // console.log(4)
        return false
    }
    if (document.querySelector("#plantType").value.trim() === "") {
        document.querySelector("#error-plantType").textContent = "chose at least one type"
        // console.log(5)
        return false
    }
    if (document.querySelector("#plantCategory").value.trim() === "") {
        document.querySelector("#error-plantCategory").textContent = "choose a category"
        // console.log(6)
        return false
    }

}

// =3=========== Ajouter ================
function ajouterPlant() {

    document.querySelector("#modalSaveBtn").addEventListener("click", (event) => {

        event.preventDefault()
        if (Validation() == false) {
            return
        }
        const newPlant = {
            id: Date.now(),
            name: document.querySelector("#plantname").value.trim(),
            scientificName: document.querySelector("#plantScientname").value.trim(),
            quantity: Number(document.querySelector("#quantity").value),
            price: Number(document.querySelector("#plantPrice").value),
            watering: document.querySelector("#plantType").value.trim(),
            category: document.querySelector("#plantCategory").value.trim(),
        }

        plants.push(newPlant)
        modal.hide();
        displayPlants(plants)



    })
}
ajouterPlant()
// =================Suppression==========

function suprimerPlant() {
    document.querySelector("#cardcontainer").addEventListener("click", (e) => {
        if (e.target.classList.contains("btn-danger")) {
            let card = e.target.closest(".card");
            let cardId = card.dataset.id;

            let index = plants.findIndex(plant => {
                return plant.id == cardId
            });

            swal("Are you sure you want to delete this plant?", {
                buttons: ["Oh noez!", true],
            }).then((willDelete) => {
                if (willDelete) {
                    if (index !== -1) {
                        plants.splice(index, 1);
                        displayPlants(plants);
                        statistics(plants);
                    }
                }
            })
        }
    })
}

suprimerPlant()
// ===============la partie de modification=============
let selectedPlant;
function modification() {
    document.querySelector("#cardcontainer").addEventListener("click", (e) => {
        if (e.target.classList.contains("btn-primary")) {
            let card = e.target.closest(".card");
            let cardId = card.dataset.id;

            selectedPlant = plants.find(plant => plant.id == cardId);

            // console.log(plant);
            modal.show();

            if (selectedPlant) {
                document.querySelector("#plantname").value = selectedPlant.name
                document.querySelector("#plantScientname").value = selectedPlant.scientificName
                document.querySelector("#quantity").value = selectedPlant.quantity
                document.querySelector("#plantPrice").value = selectedPlant.price
                document.querySelector("#plantType").value = selectedPlant.watering
                document.querySelector("#plantCategory").value = selectedPlant.category
                toSaveEditedPlant()
            }
        }
    })
}
modification()

// ============SaveEditedPlant===========

function toSaveEditedPlant() {
    document.querySelector("#modalSaveBtn").addEventListener("click", () => {
        if (selectedPlant) {
            selectedPlant.name = document.querySelector("#plantname").value.trim()
            selectedPlant.scientificName = document.querySelector("#plantScientname").value.trim()
            selectedPlant.quantity = Number(document.querySelector("#quantity").value)
            selectedPlant.price = Number(document.querySelector("#plantPrice").value)
            selectedPlant.watering = document.querySelector("#plantType").value
            selectedPlant.category = document.querySelector("#plantCategory").value
        }
        displayPlants(plants)

    })

}



// ============weather=================
const citygeo = async (city) => {
    try {
        const url = `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=10&language=en&format=json`

        const res = await fetch(url);
        const data = await res.json();

        const results = data.results[0]

        if (!data.results || data.results.length === 0) {
            console.log("City not found");
            return;
        }

        console.log(results.name);
        console.log(results.latitude);
        console.log(results.longitude);

        getweather(results.latitude, results.longitude)

    } catch (error) {
        console.log(error);
    }
}

// citygeo("safi");

// =================getweather=========

async function getweather(latitude, longitude) {

    try {
        const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,precipitation,wind_speed_10m`

        const response = await fetch(url)

        const data = await response.json();

        console.log(data.current);

        displayweatherdata(data)
       
    } catch (error) {
        console.log(error);

    }
}

// ============checkweather==========
 document.getElementById("checkweatherBtn").addEventListener("click", function () {
            const city = document.getElementById("userSearshinput").value
            citygeo(city)
        })

// ===========displayweatherdata=============
function displayweatherdata(data) {
             document.getElementById("windinfo").textContent = data.current.wind_speed_10m + " km/h"
            document.getElementById("rain").textContent = data.current.precipitation + " %"
            document.getElementById("temperature").textContent = data.current.temperature_2m + " C"
}





















































