export function menuLoad(){
    let content = document.getElementById("content");
    content.innerHTML = "";
    let appetizers = document.createElement("div");
    appetizers.classList.add("appetizers")
    let appetizerHeading = document.createElement("h1");
    appetizerHeading.innerHTML = "Appetizers";
    let mainDishes = document.createElement("div");
    mainDishes.classList.add("main-dishes")
    let mainDishesHeading = document.createElement("h1")
    mainDishesHeading.innerHTML = "Main Dishes";
    let springRolls = document.createElement("p");
    let chiliWings = document.createElement("p");
    let beefPho = document.createElement("p");
    let chickenPho = document.createElement("p");
    let saigonPho = document.createElement("p");
    let lemonGrass = document.createElement("p")
    let banhMi = document.createElement("p")
    let curryCoconut = document.createElement("p")
    springRolls.innerHTML = "<span>Fresh Spring Rolls (2)</span> — 7 <br> Shrimp, herbs, vermicelli noodles, peanut-hoisin dip.";
    saigonPho.innerHTML = "<span>Saigon Chili Wings (6 pcs)</span> — 9 <br>Crispy wings glazed in tamarind-chili sauce.";
    beefPho.innerHTML = "<span>Classic Beef Pho </span>— 13 <br>Rare beef, brisket, rice noodles, basil, bean sprouts, lime.";
    chickenPho.innerHTML ="<span>Chicken Ginger Pho</span> — 12 <br>Shredded chicken, ginger-scallion oil, cilantro.";
    saigonPho.innerHTML ="<span>Spicy Pho Saigon</span> — 14 <br>Beef pho with chili oil, jalapeño, and crispy shallots.";
    lemonGrass.innerHTML = "<span>Lemongrass Pork Vermicelli Bowl</span> — 12 <br>Grilled pork, vermicelli noodles, fresh herbs, fish sauce drizzle.";
    banhMi.innerHTML = "<span>Banh Mi Sandwich</span> — 9 <brChoice of lemongrass chicken or BBQ tofu, with pickled veggies, cilantro, and jalapeño on a crispy baguette.";
    curryCoconut.innerHTML = "<span>Curry Coconut Noodles</span> — 13 <br>Yellow curry broth, coconut milk, veggies, and crispy shallots.";
    appetizers.appendChild(springRolls);
    appetizers.appendChild(chiliWings);
    mainDishes.appendChild(beefPho);
    mainDishes.appendChild(chickenPho)
    mainDishes.appendChild(saigonPho);
    mainDishes.appendChild(lemonGrass);
    mainDishes.appendChild(banhMi);
    mainDishes.appendChild(curryCoconut);
    content.appendChild(appetizerHeading)
    content.appendChild(appetizers);
    content.appendChild(mainDishesHeading)
    content.appendChild(mainDishes)
}