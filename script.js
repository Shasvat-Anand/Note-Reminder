// VARIABLE AND CONS ARE HERE

let addNote = document.querySelector("#display-form");

let formContainer = document.querySelector("#form-container");

let form = document.querySelector("#noteform");

let closeButton = document.querySelector("#Close-btn");

const Imageurl = form.querySelector(
  "input[placeholder='https://example.com/photo.jpg']"
);

const fullname = form.querySelector("input[placeholder='Enter full name']");

const Hometown = form.querySelector("input[placeholder='Enter home town']");

const Purpose = form.querySelector(
  "input[placeholder='eg:- Quick Appointment Note']"
);

const categoryradio = form.querySelectorAll("input[name='category']");

const submitbtn = form.querySelector("#Submit-btn");

let overlay = document.querySelector("#overlay");
let appcontainer = document.querySelector("#app-container");

const stack = document.querySelector("#note-stack");
const upBtn = document.querySelector("#upBtn");
const downBtn = document.querySelector("#downBtn");

// CODE APPLIED HERE

addNote.addEventListener("click", function () {
  formContainer.style.display = "block";
  overlay.style.display = "flex";
  appcontainer.style.display = "none";
});

closeButton.addEventListener("click", function () {
  form.reset();
  formContainer.style.display = "none";
  overlay.style.display = "none";
  appcontainer.style.display = "flex";
});

function storetolocal(obj) {
  if (localStorage.getItem("task") == null) {
    let oldtask = [];
    oldtask.push(obj);

    localStorage.setItem("task", JSON.stringify(oldtask));
  } else {
    let oldtask = localStorage.getItem("task");
    oldtask = JSON.parse(oldtask);
    oldtask.push(obj);

    localStorage.setItem("task", JSON.stringify(oldtask));
  }
}

// let createnote = document.querySelector("#Submit-btn")

form.addEventListener("submit", function (dets) {
  dets.preventDefault();

  const img = Imageurl.value.trim();

  const name = fullname.value.trim();

  const city = Hometown.value.trim();

  const pur = Purpose.value.trim();

  let categoryvalue = false;

  categoryradio.forEach((radio) => {
    if (radio.checked) {
      categoryvalue = radio.value;
    }
  });

  // if(img === ""){
  //     alert("Please Enter Image Url")
  //     return;
  // }

  if (name === "") {
    alert("Please Enter full name empty spaces are not allow");
    return;
  }

  if (city === "") {
    alert("Please Enter home town empty spaces are not allow ");
    return;
  }

  if (pur === "") {
    alert("Please Enter Purpose empty spaces are not allow ");
    return;
  }

  if (!categoryvalue) {
    alert("Please Enter category empty category is not allow");
    return;
  }

  storetolocal({
    img,
    name,
    city,
    pur,
    categoryvalue,
  });

  form.reset();

  formContainer.style.display = "none";
  overlay.style.display = "none";
  showCards();
  appcontainer.style.display = "flex";
});

function showCards() {
  stack.innerHTML = "";

  let alltasks = JSON.parse(localStorage.getItem("task")) || [];

  console.log(alltasks)
  
  if (alltasks.length === 0) {
    // Create "no notes" message div
    const emptyDiv = document.createElement("div");
    emptyDiv.id = "note";
    const h1 = document.createElement("h1")
    h1.id= "msg-h1"
    h1.textContent = "No notes yet. Click 'Create Note' to add one!"
    emptyDiv.appendChild(h1)
    stack.appendChild(emptyDiv);
    return;
  }

  alltasks.forEach((task) => {
    // Main note div
    const note = document.createElement("div");
    note.id = "note";

    // Profile
    const profile = document.createElement("div");
    profile.id = "profile";

    const imgdiv = document.createElement("div");
    imgdiv.id = "imgdiv";

    const img = document.createElement("img");
    img.setAttribute(
      "src",
      `${task.img}` ||
        "https://i.pinimg.com/736x/ae/52/eb/ae52eb833cfa6c58c6d1f3e721c07552.jpg"
    );
    img.alt = "";

    imgdiv.appendChild(img);

    const h1 = document.createElement("h1");
    h1.textContent = task.name || "Golu Beta"; // from localStorage

    profile.appendChild(imgdiv);
    profile.appendChild(h1);

    // Info
    const info = document.createElement("div");
    info.id = "info";

    const h3Town = document.createElement("h3");
    h3Town.textContent = "Home Town ";
    const spanTown = document.createElement("span");
    spanTown.textContent = task.city || "Singapore";
    h3Town.appendChild(spanTown);

    const h3Purpose = document.createElement("h3");
    h3Purpose.textContent = "Purpose ";
    const spanPurpose = document.createElement("span");
    spanPurpose.textContent = task.pur || "Appointment";
    h3Purpose.appendChild(spanPurpose);

    info.appendChild(h3Town);
    info.appendChild(h3Purpose);

    // Contact
    const contact = document.createElement("div");
    contact.id = "contact";

    const callBtn = document.createElement("button");
    callBtn.id = "call";
    callBtn.innerHTML = `<i class="ri-phone-fill"></i> Call`;

    const msg = document.createElement("button");
    msg.id = "msg";
    msg.textContent = "Message";

    contact.appendChild(callBtn);
    contact.appendChild(msg);

    // Assemble
    note.appendChild(profile);
    note.appendChild(info);
    note.appendChild(contact);

    // Append to container
    document.getElementById("note-stack").appendChild(note);
  });
}

showCards();

function update() {
  const cards = document.querySelectorAll("#note-stack #note");

  for (let i = 0; i < 3; i++) {
    let note = cards[i];
    if (note) {
      note.style.zIndex = 3 - i;
      note.style.transform = `translateY(${i * 10}px) scale(${1 - i * 0.02})`;

      note.style.opacity = `${1 - i * 0.02}`;
    }
  }
}

upBtn.addEventListener("click", function () {
  let lastchild = stack.lastElementChild;
  if (lastchild) {
    stack.insertBefore(lastchild, stack.firstElementChild);
    // update
    update();
  }
});

downBtn.addEventListener("click", function () {
  let firstchild = stack.firstElementChild;
  if (firstchild) {
    stack.appendChild(firstchild);
    //update
    update();
  }
});

// ADD THE FUNCTIONALITY OF RIGHT SIDE OF ICONS FOR SHOWING THE PREFERNCE CARD

let showcase = document.querySelector("#showcase");
let black = document.querySelector("#colorperfer11");

let purple = document.querySelector("#colorperfer12");

let cyan = document.querySelector("#colorperfer13");

let yellowgreen = document.querySelector("#colorperfer14");

black.addEventListener("click", function () {
  showcase.innerHTML = "";

  let category = JSON.parse(localStorage.getItem("task"));

  if (category) {
    category.forEach((item) => {
      if (item.categoryvalue == "Emergency") {
        const note = document.createElement("div");
        note.id = "noted";

        // Profile
        const profile = document.createElement("div");
        profile.id = "profile";

        const imgdiv = document.createElement("div");
        imgdiv.id = "imgdiv";

        const img = document.createElement("img");
        img.setAttribute(
          "src",
          `${item.img}` ||
            "https://i.pinimg.com/736x/ae/52/eb/ae52eb833cfa6c58c6d1f3e721c07552.jpg"
        );
        img.alt = "";

        imgdiv.appendChild(img);

        const h1 = document.createElement("h1");
        h1.textContent = item.name || "Golu Beta"; // from localStorage

        profile.appendChild(imgdiv);
        profile.appendChild(h1);

        // Info
        const info = document.createElement("div");
        info.id = "info";

        const h3Town = document.createElement("h3");
        h3Town.textContent = "Home Town ";
        const spanTown = document.createElement("span");
        spanTown.textContent = item.city || "Singapore";
        h3Town.appendChild(spanTown);

        const h3Purpose = document.createElement("h3");
        h3Purpose.textContent = "Purpose ";
        const spanPurpose = document.createElement("span");
        spanPurpose.textContent = item.pur || "Appointment";
        h3Purpose.appendChild(spanPurpose);

        info.appendChild(h3Town);
        info.appendChild(h3Purpose);

        // Contact
        const contact = document.createElement("div");
        contact.id = "contact";

        const callBtn = document.createElement("button");
        callBtn.id = "call";
        callBtn.innerHTML = `<i class="ri-phone-fill"></i> Call`;

        const msg = document.createElement("button");
        msg.id = "msg";
        msg.textContent = "Message";

        contact.appendChild(callBtn);
        contact.appendChild(msg);

        // Assemble
        note.appendChild(profile);
        note.appendChild(info);
        note.appendChild(contact);

        // Append to container
        document.getElementById("showcase").appendChild(note);
      }
    });
  }
});

purple.addEventListener("click", function () {
  showcase.innerHTML = "";

  let category = JSON.parse(localStorage.getItem("task"));

 
  
  if (category) {
    category.forEach((item) => {
      if (item.categoryvalue == "Important") {
        const note = document.createElement("div");
        note.id = "noted";

        // Profile
        const profile = document.createElement("div");
        profile.id = "profile";

        const imgdiv = document.createElement("div");
        imgdiv.id = "imgdiv";

        const img = document.createElement("img");
        img.setAttribute(
          "src",
          `${item.img}` ||
            "https://i.pinimg.com/736x/ae/52/eb/ae52eb833cfa6c58c6d1f3e721c07552.jpg"
        );
        img.alt = "";

        imgdiv.appendChild(img);

        const h1 = document.createElement("h1");
        h1.textContent = item.name || "Golu Beta"; // from localStorage

        profile.appendChild(imgdiv);
        profile.appendChild(h1);

        // Info
        const info = document.createElement("div");
        info.id = "info";

        const h3Town = document.createElement("h3");
        h3Town.textContent = "Home Town ";
        const spanTown = document.createElement("span");
        spanTown.textContent = item.city || "Singapore";
        h3Town.appendChild(spanTown);

        const h3Purpose = document.createElement("h3");
        h3Purpose.textContent = "Purpose ";
        const spanPurpose = document.createElement("span");
        spanPurpose.textContent = item.pur || "Appointment";
        h3Purpose.appendChild(spanPurpose);

        info.appendChild(h3Town);
        info.appendChild(h3Purpose);

        // Contact
        const contact = document.createElement("div");
        contact.id = "contact";

        const callBtn = document.createElement("button");
        callBtn.id = "call";
        callBtn.innerHTML = `<i class="ri-phone-fill"></i> Call`;

        const msg = document.createElement("button");
        msg.id = "msg";
        msg.textContent = "Message";

        contact.appendChild(callBtn);
        contact.appendChild(msg);

        // Assemble
        note.appendChild(profile);
        note.appendChild(info);
        note.appendChild(contact);

        // Append to container
        document.getElementById("showcase").appendChild(note);
      }
    });
  }
});

cyan.addEventListener("click", function () {
  showcase.innerHTML = "";

  let category = JSON.parse(localStorage.getItem("task"));

  if (category) {
    category.forEach((item) => {
      if (item.categoryvalue == "Urgent") {
        const note = document.createElement("div");
        note.id = "noted";

        // Profile
        const profile = document.createElement("div");
        profile.id = "profile";

        const imgdiv = document.createElement("div");
        imgdiv.id = "imgdiv";

        const img = document.createElement("img");
        img.setAttribute(
          "src",
          `${item.img}` ||
            "https://i.pinimg.com/736x/ae/52/eb/ae52eb833cfa6c58c6d1f3e721c07552.jpg"
        );
        img.alt = "";

        imgdiv.appendChild(img);

        const h1 = document.createElement("h1");
        h1.textContent = item.name || "Golu Beta"; // from localStorage

        profile.appendChild(imgdiv);
        profile.appendChild(h1);

        // Info
        const info = document.createElement("div");
        info.id = "info";

        const h3Town = document.createElement("h3");
        h3Town.textContent = "Home Town ";
        const spanTown = document.createElement("span");
        spanTown.textContent = item.city || "Singapore";
        h3Town.appendChild(spanTown);

        const h3Purpose = document.createElement("h3");
        h3Purpose.textContent = "Purpose ";
        const spanPurpose = document.createElement("span");
        spanPurpose.textContent = item.pur || "Appointment";
        h3Purpose.appendChild(spanPurpose);

        info.appendChild(h3Town);
        info.appendChild(h3Purpose);

        // Contact
        const contact = document.createElement("div");
        contact.id = "contact";

        const callBtn = document.createElement("button");
        callBtn.id = "call";
        callBtn.innerHTML = `<i class="ri-phone-fill"></i> Call`;

        const msg = document.createElement("button");
        msg.id = "msg";
        msg.textContent = "Message";

        contact.appendChild(callBtn);
        contact.appendChild(msg);

        // Assemble
        note.appendChild(profile);
        note.appendChild(info);
        note.appendChild(contact);

        // Append to container
        document.getElementById("showcase").appendChild(note);
      }
    });
  }
});

yellowgreen.addEventListener("click", function () {
  showcase.innerHTML = "";

  let category = JSON.parse(localStorage.getItem("task"));

  if (category) {
    category.forEach((item) => {
      if (item.categoryvalue == "No Rush") {
        const note = document.createElement("div");
        note.id = "noted";

        // Profile
        const profile = document.createElement("div");
        profile.id = "profile";

        const imgdiv = document.createElement("div");
        imgdiv.id = "imgdiv";

        const img = document.createElement("img");
        img.setAttribute(
          "src",
          `${item.img}` ||
            "https://i.pinimg.com/736x/ae/52/eb/ae52eb833cfa6c58c6d1f3e721c07552.jpg"
        );
        img.alt = "";

        imgdiv.appendChild(img);

        const h1 = document.createElement("h1");
        h1.textContent = item.name || "Golu Beta"; // from localStorage

        profile.appendChild(imgdiv);
        profile.appendChild(h1);

        // Info
        const info = document.createElement("div");
        info.id = "info";

        const h3Town = document.createElement("h3");
        h3Town.textContent = "Home Town ";
        const spanTown = document.createElement("span");
        spanTown.textContent = item.city || "Singapore";
        h3Town.appendChild(spanTown);

        const h3Purpose = document.createElement("h3");
        h3Purpose.textContent = "Purpose ";
        const spanPurpose = document.createElement("span");
        spanPurpose.textContent = item.pur || "Appointment";
        h3Purpose.appendChild(spanPurpose);

        info.appendChild(h3Town);
        info.appendChild(h3Purpose);

        // Contact
        const contact = document.createElement("div");
        contact.id = "contact";

        const callBtn = document.createElement("button");
        callBtn.id = "call";
        callBtn.innerHTML = `<i class="ri-phone-fill"></i> Call`;

        const msg = document.createElement("button");
        msg.id = "msg";
        msg.textContent = "Message";

        contact.appendChild(callBtn);
        contact.appendChild(msg);

        // Assemble
        note.appendChild(profile);
        note.appendChild(info);
        note.appendChild(contact);

        // Append to container
        document.getElementById("showcase").appendChild(note);
      }
    });
  }
});


let allcard = document.querySelector("#colorperfer15")

allcard.addEventListener("click",function(){
  showcase.innerHTML =""

  let category = JSON.parse(localStorage.getItem("task"))

  
    category.forEach((item) => {
       
        const note = document.createElement("div");
        note.id = "noted";

        // Profile
        const profile = document.createElement("div");
        profile.id = "profile";

        const imgdiv = document.createElement("div");
        imgdiv.id = "imgdiv";

        const img = document.createElement("img");
        img.setAttribute(
          "src",
          `${item.img}` ||
            "https://i.pinimg.com/736x/ae/52/eb/ae52eb833cfa6c58c6d1f3e721c07552.jpg"
        );
        img.alt = "";

        imgdiv.appendChild(img);

        const h1 = document.createElement("h1");
        h1.textContent = item.name || "Golu Beta"; // from localStorage

        profile.appendChild(imgdiv);
        profile.appendChild(h1);

        // Info
        const info = document.createElement("div");
        info.id = "info";

        const h3Town = document.createElement("h3");
        h3Town.textContent = "Home Town ";
        const spanTown = document.createElement("span");
        spanTown.textContent = item.city || "Singapore";
        h3Town.appendChild(spanTown);

        const h3Purpose = document.createElement("h3");
        h3Purpose.textContent = "Purpose ";
        const spanPurpose = document.createElement("span");
        spanPurpose.textContent = item.pur || "Appointment";
        h3Purpose.appendChild(spanPurpose);

        info.appendChild(h3Town);
        info.appendChild(h3Purpose);

        // Contact
        const contact = document.createElement("div");
        contact.id = "contact";

        const callBtn = document.createElement("button");
        callBtn.id = "call";
        callBtn.innerHTML = `<i class="ri-phone-fill"></i> Call`;

        const msg = document.createElement("button");
        msg.id = "msg";
        msg.textContent = "Message";

        contact.appendChild(callBtn);
        contact.appendChild(msg);

        // Assemble
        note.appendChild(profile);
        note.appendChild(info);
        note.appendChild(contact);

        // Append to container
        document.getElementById("showcase").appendChild(note);
      }
    )
})

