console.log("Discover Colombo JavaScript is working!");

const favouriteButtons = document.querySelectorAll("main section button:not(.details-button):not([id]):not(#contact-form button)");

favouriteButtons.forEach(function(button) {
    const card = button.closest("section");
    const name = card.querySelector("h3").textContent;

    let favourites = JSON.parse(localStorage.getItem("favourites")) || [];

    if (favourites.includes(name)) {
        button.textContent = "Added to Favourites ❤️";
    }

    button.addEventListener("click", function() {
        let favourites = JSON.parse(localStorage.getItem("favourites")) || [];

        if (favourites.includes(name)) {
            favourites = favourites.filter(function(item) {
                return item !== name;
            });
            button.textContent = "Add to Favourites";
        } else {
            favourites.push(name);
            button.textContent = "Added to Favourites ❤️";
        }

        localStorage.setItem("favourites", JSON.stringify(favourites));
        updateFavouritesCount();

    });
});

const favouritesList = document.getElementById("favourites-list");

if (favouritesList) {
    const savedFavourites =
        JSON.parse(localStorage.getItem("favourites")) || [];

    if (savedFavourites.length === 0) {
        favouritesList.textContent = "You have no favourites yet.";
    } else {
        savedFavourites.forEach(function(name) {
           const item = document.createElement("div");
item.className = "favourite-card"; 
            item.textContent = "❤️ " + name;
     const photoFiles = {
    "Gangaramaya Temple": "gangaramaya-temple.jpg",
    "Jami Ul-Alfar Mosque (Red Mosque)": "red-mosque.jpg",
    "Sri Kailawasanathan Temple": "hindu-temple.jpg",
    "Colombo Lotus Tower": "lotus-tower.jpg",
    "Galle Face Green": "galle-face-green.jpg",
    "Pettah Market": "pettah-market.jpg"
};

if (photoFiles[name]) {
    const photo = document.createElement("img");
    photo.src = "media/" + photoFiles[name];
    photo.alt = name;
    item.prepend(photo);
}       
            favouritesList.appendChild(item);
            const removeButton = document.createElement("button");
removeButton.textContent = "Remove";
item.appendChild(removeButton);

removeButton.addEventListener("click", function() {
    const updatedFavourites = savedFavourites.filter(function(place) {
        return place !== name;
    });

    localStorage.setItem("favourites", JSON.stringify(updatedFavourites));
    item.remove();
});


        });
    }
}

const favouritesCount = document.getElementById("favourites-count");

function updateFavouritesCount() {
    if (favouritesCount) {
        const saved = JSON.parse(localStorage.getItem("favourites")) || [];
        favouritesCount.textContent = saved.length;
    }
}

updateFavouritesCount();

const searchBox = document.getElementById("search-attractions");

if (searchBox) {
    const attractionCards = document.querySelectorAll("main section");

    searchBox.addEventListener("input", function() {
        const searchText = searchBox.value.toLowerCase();

        attractionCards.forEach(function(card) {
            const attractionName = card.querySelector("h3").textContent.toLowerCase();

            if (attractionName.includes(searchText)) {
                card.style.display = "";
            } else {
                card.style.display = "none";
            }
        });
    });
}

const categoryFilter = document.getElementById("category-filter");

if (categoryFilter) {
    const cards = document.querySelectorAll("main section");

    categoryFilter.addEventListener("change", function() {
        const selectedCategory = categoryFilter.value;

        cards.forEach(function(card) {
            const category = card.querySelector("p").textContent;

            if (selectedCategory === "all" ||
                category.includes(selectedCategory)) {
                card.style.display = "";
            } else {
                card.style.display = "none";
            }
        });
    });
}

function filterAttractionsTogether() {
    const search = document.getElementById("search-attractions");
    const category = document.getElementById("category-filter");

    if (!search || !category) return;

    document.querySelectorAll("main section").forEach(function(card) {
        const name = card.querySelector("h3").textContent.toLowerCase();
        const cardCategory = card.querySelector("p").textContent;

        const matchesSearch = name.includes(search.value.toLowerCase());
        const matchesCategory = category.value === "all" ||
                                cardCategory.includes(category.value);

        card.style.display = matchesSearch && matchesCategory ? "" : "none";
    });
}

if (document.getElementById("search-attractions") &&
    document.getElementById("category-filter")) {
    document.getElementById("search-attractions")
        .addEventListener("input", filterAttractionsTogether);

    document.getElementById("category-filter")
        .addEventListener("change", filterAttractionsTogether);
}


document.querySelectorAll(".details-button").forEach(function(button) {
    button.addEventListener("click", function() {
        const details = button.nextElementSibling;

        details.hidden = !details.hidden;

        button.textContent = details.hidden ? "View Details" : "Hide Details";
    });
});

const contactForm = document.querySelector("#contact-form");

if (contactForm) {
    contactForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const name = document.querySelector("#contact-name").value.trim();
        const email = document.querySelector("#contact-email").value.trim();
        const message = document.querySelector("#contact-message").value.trim();
        const feedback = document.querySelector("#form-feedback");

        if (name === "" || email === "" || message === "") {
            feedback.textContent = "Please complete all fields.";
        } else {
            feedback.textContent = "Thank you! Your message has been validated successfully.";
            contactForm.reset();
        }
    });
}
// Colombo landmark slideshow
const landmarkImage = document.getElementById("landmark-image");

if (landmarkImage) {
    const landmarks = [
        {
            name: "Seema Malaka Temple",
           image: "media/seema-malaka.jpg", 
onlineImage: "https://pd.w.org/2024/07/414669d485a8c3846.64649074-2048x922.jpg"
        },
        {
            name: "Independence Memorial Hall",
            image: "media/independence-hall.jpg",
onlineImage: "https://upload.wikimedia.org/wikipedia/commons/5/5b/20160122_Sri_Lanka_3642_Colombo_sRGB_%2825470214750%29.jpg"
        },
        {
            name: "Old Parliament Building",
            image: "media/old-parliament-building.jpg",
onlineImage: "https://upload.wikimedia.org/wikipedia/commons/e/e2/Old_Parliament_Building%2C_Colombo.JPG"
        },
        {
            name: "Colombo National Museum",
            image: "media/national-museum.jpg",
onlineImage: "https://upload.wikimedia.org/wikipedia/commons/b/bb/SL_Colombo_asv2020-01_img10_National_Museum.jpg"
        },
        {
            name: "Colombo Lighthouse",
image: "media/lighthouse.jpg",
onlineImage: "https://upload.wikimedia.org/wikipedia/commons/2/27/Colombo_Port_Lighthouse.jpg"            
        },
        {
            name: "Colombo Town Hall",
image: "media/town-hall.jpg",
onlineImage: "https://upload.wikimedia.org/wikipedia/commons/1/10/UG-LK_Photowalk_-_Town_Hall_-_2017-03-09.jpg"            
        }
    ];
    // Preload landmark images
landmarks.forEach(function(landmark) {
    const image = new Image();
    image.src = landmark.image;
});

    let currentIndex = 0;
    let slideshowTimer = null;

  function showLandmark() {
    const landmark = landmarks[currentIndex];
    const newImage = new Image();

    newImage.onload = function() {
        if (landmark !== landmarks[currentIndex]) return;

        landmarkImage.src = newImage.src;
        landmarkImage.alt = landmark.name + " in Colombo";

        document.getElementById("landmark-name")
            .textContent = landmark.name;

        document.getElementById("landmark-location").href =
            "https://www.google.com/maps/search/?api=1&query=" +
            encodeURIComponent(landmark.name + " Colombo");
    };

   newImage.onerror = function() {
    newImage.onerror = null;
    newImage.src = landmark.onlineImage;
};

newImage.src = landmark.image;
}  

    function nextLandmark() {
        currentIndex = (currentIndex + 1) % landmarks.length;
        showLandmark();
    }

    document.getElementById("next-image")
        .addEventListener("click", nextLandmark);

    document.getElementById("start-slideshow")
        .addEventListener("click", function() {
            if (slideshowTimer === null) {
                slideshowTimer = setInterval(nextLandmark, 3000);
            }
        });

    document.getElementById("stop-slideshow")
        .addEventListener("click", function() {
            clearInterval(slideshowTimer);
            slideshowTimer = null;
        });

    showLandmark();
}
// Play Colombo introduction video
const playIntro = document.getElementById("play-intro");
const videoCover = document.getElementById("video-cover");
const colomboVideo = document.getElementById("colombo-video");

if (playIntro && videoCover && colomboVideo) {
    playIntro.addEventListener("click", function() {
        videoCover.hidden = true;
        colomboVideo.hidden = false;
        colomboVideo.play();
    });
}
// Background colour changer
const colourButtons = {
    "red-theme": "redBack",
    "green-theme": "greenBack",
    "blue-theme": "blueBack",
    "default-theme": ""
};

Object.keys(colourButtons).forEach(function(id) {
    const button = document.getElementById(id);

    if (button) {
        button.addEventListener("click", function() {
            document.body.classList.remove(
                "redBack", "greenBack", "blueBack"
            );
localStorage.setItem("backgroundColour", colourButtons[id]);
            if (colourButtons[id]) {
                document.body.classList.add(colourButtons[id]);
            }
        });
    }
});
const savedColour = localStorage.getItem("backgroundColour");

if (savedColour) {
    document.body.classList.add(savedColour);
}
// Mobile burger menu
const menuToggle = document.querySelector(".menu-toggle");

if (menuToggle) {
    menuToggle.hidden = false;

    menuToggle.addEventListener("click", function () {
        const expanded = menuToggle.getAttribute("aria-expanded") === "true";

        menuToggle.setAttribute("aria-expanded", String(!expanded));
        menuToggle.textContent = expanded ? "☰ Menu" : "✕ Close Menu";
    });
}








