class Activity {
    constructor(id, title, description, urlImage) {
        this.id = id;
        this.title = title;
        this.description = description;
        this.image = urlImage;
    }
};

class Repositorio{
    constructor() {
        this.activities = [];
        this.id = 1; 
    }


        getAllActivities(title, description, urlImage) {
        const newActivity = new Activity(this.id, title, description, urlImage); 
        this.activities.push(newActivity);
        this.id++;

        return newActivity;
        }

        getList() {
            return this.activities
        }

    createActivity() { 
    
        return this.activities.map((card, i) => (
            `tarjeta ${i + 1}
            ID: ${card.id}
            Title: ${card.title}
            Description: ${card.description}
            image: ${card.image}
            ---------------------------------`
        )).join("\n");
    }

    deleteActivity(id) {
      
        this.activities = this.activities.filter(Activity => Activity.id !== id);  
    }
}

const repo = new Repositorio();


function elementoActividad(activity) {
    const {id, title, description, image} = activity; 

    const newDiv = document.createElement("div"); 
    newDiv.classList.add("card"); 

    const img = document.createElement("img");
    img.src = image; 

    const h2 = document.createElement("h2"); 
    h2.textContent = title; 

    const span = document.createElement("span");
    span.textContent = "x";
    span.classList.add("boton");

    span.addEventListener("click", () => {
    repo.deleteActivity(id);
    convertirActividades();
});

    const p = document.createElement("p");
    p.textContent = description; 

    newDiv.appendChild(span);
    newDiv.appendChild(h2);
    newDiv.appendChild(img);
    newDiv.appendChild(p); 

    return newDiv;
}

function convertirActividades() {
    const contenedor = document.querySelector(".organizadorTarjetas"); 
    contenedor.innerHTML = ""; 

    const actividades = repo.getList();
    
    const htmlCards = actividades.map(activity => elementoActividad(activity));

    htmlCards.forEach(card => {
        contenedor.appendChild(card); 
    })
}

function handler() {
    const inputTitle = document.getElementById("title");
    const inputDescription = document.getElementById("description");
    const inputImage = document.getElementById("image"); 

    const title = inputTitle.value;
    const description = inputDescription.value;
    const urlImage = inputImage.value.trim(); 

    if (!title || !description || !urlImage) {
        alert("Please it is necesary to fill all the boxes");
        return; 
    }

    repo.getAllActivities(title, description, urlImage); 
    convertirActividades();
}

  const sumit = document.getElementById("boton");

    sumit.addEventListener("click", function(event) {
        event.preventDefault();
        handler();
    }); 