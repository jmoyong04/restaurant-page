export function aboutLoad(){
    let content = document.getElementById("content");
    content.innerHTML = "";
    let hoursHeading = document.createElement("h1");
    let storeHours = document.createElement("ul");
    let monThurs = document.createElement("li");
    let friday = document.createElement("li");
    let saturday = document.createElement("li");
    let sunday = document.createElement("li");
    let note = document.createElement("p");
    note.classList.add("note");
    let contactHeading = document.createElement("h1");
    let contact = document.createElement("ul");
    let phone = document.createElement("li");
    let email = document.createElement("li");
    let address = document.createElement("li");
    let reservations = document.createElement("li");
    let catering = document.createElement("li");
    let social = document.createElement("li");
    hoursHeading.textContent = "Phonominal — Hours (Central Time)"
    monThurs.innerHTML = "<span>Mon–Thu:<span> 11:00 AM – 9:00 PM";
    friday.innerHTML = "<span>Fri:</span> 11:00 AM – 10:00 PM";
    saturday.innerHTML = "<span>Sat:</span> 12:00 PM – 10:00 PM";
    sunday.innerHTML = "<span>Sun:</span> 12:00 PM – 8:00 PM"
    note.innerHTML = "<em>Kitchen closes 30 min before listed hours. Last seating 15 min before close. Holiday hours may vary.</em>";
    contactHeading.textContent = "Contact";
    phone.innerHTML = "<span>Phone:</span> (612) 555-0179";
    email.innerHTML = "<span>Email:</span> hello@phonominal.com";
    address.innerHTML = "<span>Address:</span> 123 Noodle St, Minneapolis, MN 55414";
    reservations.innerHTML = "<spanReservations:</span> reserve@phonominal.com";
    catering.innerHTML = "<span>Catering:</span> catering@phonominal.com";
    social.innerHTML = "<span>Social:</span> @phonominalmpls (IG • TikTok)";
    storeHours.appendChild(monThurs);
    storeHours.appendChild(friday);
    storeHours.appendChild(saturday);
    storeHours.appendChild(sunday);
    storeHours.appendChild(note);
    contact.appendChild(phone);
    contact.appendChild(email);
    contact.appendChild(address);
    contact.appendChild(reservations);
    contact.appendChild(catering);
    contact.appendChild(social);
    content.appendChild(hoursHeading);
    content.appendChild(storeHours);
    content.appendChild(contactHeading);
    content.appendChild(contact);



}