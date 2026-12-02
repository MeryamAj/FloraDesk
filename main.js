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
        Aromatique(plants);
        Plantedinterieur(plants);
        Arbrefruitier(plants);
        Succulente(plants);
        Planteornementale(plants);

        // suppreme();

}).catch(error =>{
        console.log(error);
    });
    
}
chargerDemandes();

function Rrfrrences(array)
{
    let refrrence = array.length;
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
    refrence.textContent= Rrfrrences(array);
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
   
function statut(array)
{
    if(array.quantity > 5)
    {
        return true;
    }
    return false
}
function affichageplants(array)
{   
    array.forEach(element => {
        const divcarst = document.getElementById("carts");
        // divcarst.replaceChildren();
        const maindiv = document.createElement("div");
        maindiv.classList.add("border");
        const divmain = document.createElement("div");
        const statut = document.createElement("span");
         let vstatut = element.quantity;
        if(vstatut)
        {
            statut.textContent = "Disponeble";
        }
        else
        {
            statut.textContent = "stock critique";
            statut.classList.add("bg-red-100","text-red-700")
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
        buttonsmodifer.classList.add("flex-1", "bg-green-100","text-green-700", "p-2","rounded-lg");

        const buttonsuppreme = document.createElement("button");
        buttonsuppreme.textContent = "Suppreme";
        buttonsuppreme.classList.add("bg-red-100","text-red-600","px-3","rounded-lg");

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
        container.innerHTML = "";
        affichageplants(plants);

    })
}
function Aromatique(array)
{
    const category = document.getElementById("categorie");
    category.addEventListener("click",(event) =>{
        event.preventDefault();
        let result = array.filter((element) => element.category === "Aromatique");
        console.log(result);
        const container = document.getElementById("carts");
        container.innerHTML = "";
        affichageplants(result);

    })
}
function Plantedinterieur(array)
{
    const category = document.getElementById("categorie");
    category.addEventListener("click",(event) =>{
        event.preventDefault();
        let result = array.filter((element) => element.category === "Plante d'intérieur");
        console.log(result);
        const container = document.getElementById("carts");
        container.innerHTML = "";
        affichageplants(result);

    })
}
function Arbrefruitier(array)
{
    const category = document.getElementById("categorie");
    category.addEventListener("click",(event) =>{
        event.preventDefault();
        let result = array.filter((element) => element.category === "Arbre fruitier");
        console.log(result);
        const container = document.getElementById("carts");
        container.innerHTML = "";
        affichageplants(result);

    })
}
function Succulente(array)
{
    const category = document.getElementById("categorie");
    category.addEventListener("click",(event) =>{
        event.preventDefault();
        let result = array.filter((element) => element.category === "Succulente");
        console.log(result);
        const container = document.getElementById("carts");
        container.innerHTML = "";
        affichageplants(result);

    })
}
function Planteornementale(array)
{
    const category = document.getElementById("categorie");
    category.addEventListener("click",(event) =>{
        event.preventDefault();
        let result = array.filter((element) => element.category === "Plante ornementale");
        console.log(result);
        const container = document.getElementById("carts");
        container.innerHTML = "";
        affichageplants(result);

    })
}
     
function ajouter(name,exposition,category,quantity,price)
{
    let information = {
        name : name,
        exposition : exposition,
        category : category,
        quantity : quantity,
        price : price
    }
    if(validation(information))
    {
        // console.log(information.price);
        // console.log(information.quantity);
        plants.push(information);
        // console.log(newlist);
        affichageplants(plants);

        
        

    }
    else
    {
        console.log("invalide")
    }
   

}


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

function suppreme()
{
    const buttons = document.querySelectorAll("button");
    buttons.forEach(btn =>{
        btn.addEventListener("click", (event) =>{
        event.preventDefault();
        const buttonsup = event.target.closest(".button_sup");
        console.log(buttonsup);
        if(buttonsup)
        {
            buttonsup.closest(".divmoyen").remove();

        }

    })

    })


    
}

const form = document.forms["ajouter"];
form.addEventListener("submit", (event) =>{
    event.preventDefault();
    let name = form.Namee.value;
    let exposition = form.expose.value;
    let category = form.categorie.value;
    let quantity = form.quantite.value;
    let price = form.prixuni.value;
    ajouter(name,exposition,category,quantity,price);
    form.reset();
})


