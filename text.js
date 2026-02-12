
let foodsSection = document.querySelector(".food");

function Text(url) {
    foodsSection.innerHTML = ""

    let p = new XMLHttpRequest();
    p.open("GET", url, true);
    p.onload = () => {
        if (p.readyState == 4 && p.status == 200) {
            let date = JSON.parse(p.responseText);
            console.log(date);
            let products = date.recipes;
            products.map((x) => {
                foodsSection.innerHTML += `
            
            <div class="card">
               <img src="${x.image}">
               <div class="text-food">
                  <h3>${x.name}</h3>
                  <p class="ing"><span>Ingredients:</span> ${x.ingredients}</p>
                  <p class="se">See Recipe></p>
                  
                </div>
                
                
           
            </div>
            <hr>
           
            
            
            
            `
            })
        }
    }
    p.send();
    
}



Text('https://dummyjson.com/recipes')
let testInput = document.querySelector("input");
testInput.addEventListener("input", () => {
    let y = testInput.value;
    let newLink = `'https://dummyjson.com/recipes/search?q=Margherita'=${testInput.value}`;
    Text(newLink)
})

