import dish1 from "./jennifer-schmidt-zOlQ7lF-3vs-unsplash.jpg";
import dish2 from "./lindsay-moe-XEuxw1e97d8-unsplash.jpg";
import dish3 from "./mae-mu-H5Hj8QV2Tx4-unsplash.jpg";
export function initialLoad(){
    let content = document.getElementById("content");
    content.innerHTML = ""
    const title = document.createElement("div");
    const images = document.createElement("div");
    const bio = document.createElement("div");
    title.classList.add("title");
    images.classList.add("images");
    bio.classList.add("bio");
    title.textContent = "Phonominal Vietnamese Kitchen"
    bio.textContent = "At Phonominal, we believe a bowl of pho should be more than just soup—it should be an experience. Blending rich, slow-simmered broths with fresh herbs and bold flavors, we serve comfort in every spoonful. Whether you’re here for a quick slurp, a cozy meal with friends, or just chasing that perfect noodle pull, our bowls are crafted to be nothing short of… well, phở-nominal."
    let img1 = document.createElement("img")
    let img2 = document.createElement("img")
    let img3 = document.createElement("img")
    img1.src = dish1;
    img2.src = dish2;
    img3.src = dish3;
    images.appendChild(img1);
    images.appendChild(img2);
    images.appendChild(img3);
    content.appendChild(title);
    content.appendChild(images);
    content.appendChild(bio);
}