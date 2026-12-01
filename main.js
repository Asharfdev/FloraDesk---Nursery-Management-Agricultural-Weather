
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
    cardcontainer.innerHTML += `<div class="card" style="width: 18rem;">
                                <img src="assets/test.png" class="card-img-top" alt="...">
                                <div class="card-body">
                                    <div class="d-flex justify-content-between">
                                        <h5 class="card-title">Menthe Verte</h5>
                                        <p class="Price">$32.00</p>
                                    </div>
                                    <div class="d-flex ">
                                        <p>scientific Name : Mentha piperita</p>
                                    </div>
                                    <div class="d-flex ">
                                        <p>category : Aromatique<p>
                                    </div>

                                    <div class="d-flex ">
                                        <p>watering : Fréquent </p>
                                    </div>
                                    <div> <p>Quantity : 05 Plants</p></div>
                                    <div class="d-flex justify-content-between gap-3 mt-4">
                                        <button class="btn btn-primary w-50 rounded-3">Edit</button>
                                        <button class="btn btn-danger w-50  rounded-3">Delete</button>
                                    </div>
                                </div>
                            </div>`
    
});

    
}