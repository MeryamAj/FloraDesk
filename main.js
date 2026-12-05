let plants = [];
function chargerDemandes()
{
    fetch('plants.json').then((respons) =>
    {
        if(!respons.ok){
            throw new Error(`Erreur HTTP ${respons.status}`);
            
        }
        return respons.json();
    }).then((data) =>{

        plants = data.plants;
       
        affichageindicateurs(plants);
        affichageplants(plants);
        recherch(plants);
        filter(plants);
        Trier(plants);

        

}).catch(error =>{
        console.log(error);
    });
    
}
chargerDemandes();

function Rrfrrences()
{
    let refrrence = plants.length;
    return refrrence;
}
function quantitetotal(array)
{
    let quantiti = array.reduce((sum,element) =>{
        return (sum + element.quantity);
    },0);
     return quantiti;
    
}
function valeurdustock(array)
{
    let prixtotal = array.reduce((sum,element) =>{
        return (sum + element.price * element.quantity);
    },0);
    return prixtotal;
}

function affichageindicateurs(array)
{
    const divrefrence = document.getElementById("referee");
    const divquantiti = document.getElementById("divquantite");
    const divprix = document.getElementById("prixt");


    let refrence = document.createElement("h3");
    refrence.textContent= Rrfrrences();
    refrence.classList.add("text-3xl","font-bold");
    let quantite = document.createElement("h3");
    quantite.textContent = quantitetotal(array);
    quantite.classList.add("text-3xl","font-bold");
    let prixtotal = document.createElement("h3");
    prixtotal.textContent = valeurdustock(array) + " DH";
    prixtotal.classList.add("text-3xl","font-bold");

    divprix.appendChild(prixtotal);
    divquantiti.appendChild(quantite);
    divrefrence.appendChild(refrence);

}
   
function statute(element)
{
    if(element > 5)
    {
        return true;
    }
    return false
}
function affichageplants(array)
{   
    const divcarst = document.getElementById("carts");
    
    divcarst.replaceChildren();
    
    array.forEach(element => {
        const maindiv = document.createElement("div");
        maindiv.classList.add("border");
        const divmain = document.createElement("div");
        const statut = document.createElement("span");
         let vstatut = statute(element.quantity);
        if(vstatut)
        {
            statut.textContent = "Disponeble";
            statut.classList.add("bg-green-100","text-green-700","px-3","rounded-lg")
        }
        else
        {
            statut.textContent = "stock critique";
            statut.classList.add("bg-red-100","text-red-700","px-3","rounded-lg")
        }

        const divpic = document.createElement("div");
        const pic = document.createElement("img");
        pic.classList.add("h-28","items-center","justify-center")
        pic.src = element.image;
        divpic.appendChild(pic);
        maindiv.appendChild(divpic);

        const name = document.createElement("h3");
        name.textContent = element.name;
        name.classList.add("font-bold","text-gray-800");

        const prix = document.createElement("p");
        prix.textContent = "Prix : " + element.price + "DH";
        prix.classList.add("font-bold","text-gray-800");

        const stock = document.createElement("p");
        stock.textContent = "Stock : " + element.quantity;
        stock.classList.add("font-bold","text-gray-800");

        const category = document.createElement("p");
        category.textContent = "Category : "+ element.category;
        category.classList.add("font-bold","text-gray-800");

        const exposition = document.createElement("p");
        exposition.textContent = "Exposition : " + element.exposition;
        exposition.classList.add("font-bold","text-gray-800");

        const buttonsmodifer = document.createElement("button");
        buttonsmodifer.textContent = "Modifier";
        buttonsmodifer.classList.add("flex-1", "bg-green-100","text-green-700", "p-2","rounded-lg","update");
        buttonsmodifer.setAttribute("data-id",element.id);

        const buttonsuppreme = document.createElement("button");
        buttonsuppreme.textContent = "Suppreme";
        buttonsuppreme.classList.add("bg-red-100","text-red-600","px-3","rounded-lg","supremme");
        buttonsuppreme.setAttribute("data-id",element.id);

        divmain.appendChild(statut);
        divmain.appendChild(name);
        divmain.appendChild(prix);
        divmain.appendChild(stock);
        divmain.appendChild(category);
        divmain.appendChild(exposition);
        divmain.appendChild(buttonsmodifer);
        divmain.appendChild(buttonsuppreme);

        maindiv.appendChild(divmain);
        divcarst.appendChild(maindiv);
    });

    buttonmodifer();
    buttonsuppreme();
}

function buttonmodifer()
{
     let buttonsmodifer = document.querySelectorAll(".update");
     buttonsmodifer.forEach((element) =>{
        element.addEventListener("click" , (event) =>{
        event.preventDefault();
        modification(event);
     })
    })

}

function buttonsuppreme()
{
    let buttonsupprem = document.querySelectorAll(".supremme");
    buttonsupprem.forEach((element) =>{
        element.addEventListener("click" , (event) =>{
            event.preventDefault();
            supremmeplant(event);

        })
    })

}



function recherch(array)
{
    const serch = document.getElementById("serch");
    serch.addEventListener("input", (event) =>{
        event.preventDefault();
        let input = serch.value;
        // console.log(input);
        let plants = array.filter((element) => element.name.toLowerCase().includes(input.toLowerCase()) );
        const container = document.getElementById("carts");
        container.replaceChildren();
        affichageplants(plants);

    })
}

function filter(array)
{
    
    const categ = document.getElementById("categorieee");
    categ.addEventListener('change', (event) =>{
        // console.log(event);
        // console.log(event.target.value);
        if(event.target.value === "Toutes les catégories");
        {
            console.log("tout")
            const container = document.getElementById("carts");
            container.replaceChildren();
            affichageplants(plants);

        }

        let re = array.filter((element) => element.category === event.target.value );
        const container = document.getElementById("carts");
        container.replaceChildren();
        affichageplants(re);


})
}
function Trier()
{
    const trier = document.getElementById("tree");
    
    trier.addEventListener('change' , (event) =>{
        console.log(event.target.value);
        if(event.target.value === "Trier : Nom A-Z")
        {
           plants.sort((a,b) => a.name.localeCompare(b.name));
        }
        else if(event.target.value === "NomZ-A")
        {
            plants.sort((a,b) => a.name.localeCompare(b.name)).reverse();
        }
        else if(event.target.value === "Prix-croissant")
        {
            plants.sort((a,b) => a.price - b.price);
        }
        else if(event.target.value === "Prix-décroissant")
        {
            plants.sort((a,b) => a.price - b.price).reverse();
        }
        else if(event.target.value === "quantité-croissan")
        {
            plants.sort((a,b) => a.quantity - b.quantity);
        }
        else if(event.target.value === "quantité-décroissant")
        {
            plants.sort((a,b) => a.quantity - b.quantity).reverse();
        }
        
         const container = document.getElementById("carts");
            container.replaceChildren();
            affichageplants(plants);


    })

}
function ajouter(name,exposition,category,quantity,price)
{
    
    let information = {
        id : Date.now(),
        name : name,
        exposition : exposition,
        category : category,
        quantity : quantity,
        price : price
    }
    if(validation(information))
    {
        
        plants.push(information);
        affichageplants(plants);
           
    }
    else
    {
        console.log("invalide")
    }
}
//--------button for furmulaire---------
const buttonajoute = document.getElementById("buttnajouter");
const formula = document.getElementById("formaula")
buttonajoute.addEventListener("click" , () =>{
    formula.classList.remove("hidden")
      
})

const buttonannuler = document.getElementById("annuler");
buttonannuler.addEventListener("click", () =>{
    formula.classList.add("hidden");
})



function validationname(name)
{
    let regex = /^(?!\s*$).+/;
    if(regex.test(name))
    {
        return true;
    }
    return false;
}
function validationexposition(exposition)
{
    let regex = /^(?!\s*$).+/;
    if(regex.test(exposition))
    {
        return true;
    }
    return false;
}
function validationcategorie(categorie)
{
    let regex = /^(?!\s*$).+/;
    if(regex.test(categorie))
    {
        return true;
    }
    return false;
}
function validationquantite(quantite)
{
    let regex = /^\d+$/;
    if(regex.test(quantite))
    {
        return true;
    }
    return false;
}
function validationprix(prix)
{
    let regex = /^\d+$/;
    if(regex.test(prix))
    {
        return true;
    }
    return false;
}
function validation(formatin)
{
    if(validationname(formatin.name) && validationexposition(formatin.exposition) && validationcategorie(formatin.category) && validationquantite(formatin.quantity) && validationprix(formatin.price))
    {
        return true;
    }
    return false;
}
let idplant;
function modification(event)
{
    let id = event.currentTarget.dataset.id;
   
    idplant = getplantbyid(id);
    form.Namee.value = idplant.name;
    form.expose.value = idplant.exposition;
    form.categorie.value = idplant.category;
    form.quantite.value = idplant.quantity;
    form.prixuni.value = idplant.price;

    
}

function saveupdate()
{
    let plant = idplant;
    plant.name = form.Namee.value;
    plant.exposition = form.expose.value;
    plant.category = form.categorie.value;
    plant.quantity = form.quantite.value;
    plant.price = form.prixuni.value;

    affichageplants(plants);
    idplant = null;

}
function supremmeplant(event)
{
    let id = event.currentTarget.dataset.id
    let indexid = plants.findIndex(idpalnt => idpalnt.id == id);
    if(indexid != -1)
    {
        plants.splice(indexid,1);
        affichageplants(plants);
        alert("Are you sure you want delete");

    }
}

function getplantbyid(id)
{
    return plants.find(idplant => idplant.id == id)
}


const form = document.forms["ajouter"];
form.addEventListener("submit", (event) =>{
    event.preventDefault();
    let name = form.Namee.value;
    let exposition = form.expose.value;
    let category = form.categorie.value;
    let quantity = form.quantite.value;
    let price = form.prixuni.value;
    if(idplant)
    {
        if(confirm("are you sure you want update"))
        {
            saveupdate()
            form.reset();
        }
    }
    else
    {
        ajouter(name,exposition,category,quantity,price);
        form.reset();
    }
    
})



const cityinput = document.getElementById("city");
cityinput.addEventListener("input", (event) =>{
    event.preventDefault();
    
    let nameofcity = cityinput.value;
    let city = document.getElementById("ville");
    city.textContent = nameofcity;
    meteo(nameofcity)


})


let listmeteo = [];


function meteo(name)
{
     fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${name}&count=1&language=en&format=json`).then((respons) =>
    {
        if(!respons.ok){
            throw new Error(`Erreur HTTP ${respons.status}`);
            
        }
        return respons.json();
    }).then((data) =>{
        // console.log(data)
        listmeteo = data.results;
       
       let latitudee = listmeteo[0].latitude;
       let longitudee = listmeteo[0].longitude;
       detailsmeteo(latitudee,longitudee);




        

}).catch(error =>{
        console.log(error);
    });

}










let detatilsmeteo = [];
function detailsmeteo(latitude,longitude)
{
    fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&hourly=temperature_2m&current=temperature_2m,rain,wind_speed_10m`).then((respons) =>
    {
        if(!respons.ok){
            throw new Error(`Erreur HTTP ${respons.status}`);
            
        }
        return respons.json();
    }).then((data) =>{
        console.log(data)
        detatilsmeteo = data.current;
        console.log(detatilsmeteo);

    let vent = document.getElementById("vente");
    vent.textContent = `${detatilsmeteo.wind_speed_10m}km/h`;
    let Ressentii = document.getElementById("ressenti");
    Ressentii.textContent = `${detatilsmeteo.temperature_2m}°`;


       
        

        

}).catch(error =>{
        console.log(error);
    });
    
}










