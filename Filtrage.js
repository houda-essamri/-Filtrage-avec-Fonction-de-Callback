const produits = [ { nom: "Pomme", prix: 3 },
{ nom:"Banane", prix: 2 },
{ nom:"Kiwi", prix: 5 },
{ nom:"Mangue", prix: 8 }];


function filtrerProduits(tableau, callback)
{
    let result = [];
    for(item of tableau)
    {
        if(callback(item))
        {
            result.push(item);
        }
    }
    return result;
}

const prixinf = function(produits)
{
    return produits.prix < 5;
}


const afficher = () => console.log(filtrerProduits(produits, prixinf));