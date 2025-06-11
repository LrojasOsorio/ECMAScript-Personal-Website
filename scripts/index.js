class activity {
    constructor(title, description, urlImage) {
        this.title = title;
        this.description = description;
        this.image = urlImage;
    }
}

class activityarray{
    constructor() {
        this.activities = []; 
    }

    addActivities(title, description, urlImage) {
        if (!title || !description || !urlImage) {
            return "It is necessary to provide a title activity, description activity and a url image activity"; 
        }

        const newActivity = new activity(title, description, urlImage); 
        this.activities.push(newActivity);

        return "activity added successfuly"; 
    }

    repositorio() {
        if (this.activities.length === 0){
            return "There are no activities added"; 
        }

        return this.activities.map((card, i) => (
            `tarjeta ${i + 1}
            Title: ${card.title}
            Description: ${card.description}
            image: ${card.image}
            ---------------------------------`
        )).join("\n");
    }
}

const repo = new activityarray();

console.log(repo.addActivities("Leer", "Ayuda al conocimiento", "https://imagen.com/libro.jpg"));
console.log(repo.addActivities("Programar", "A veces frustra, pero es genial", "https://imagen.com/libro.jpg")); 

console.log(repo.repositorio()); 