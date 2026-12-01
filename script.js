
/* PORTFOLIO REPA - W3SCHOOLS VANILLA JAVASCRIPT */


// 1. LIVE CLOCK & DATE DISPLAY

var liveDateTime = document.getElementById("liveDateTime");
function updateClock() {
    var now = new Date();
    if (liveDateTime) {
        liveDateTime.textContent =
            now.toDateString() + " | " +
            now.toLocaleTimeString("en-MY");
    }
}
updateClock();
setInterval(updateClock, 1000);


// 2. PORTFOLIO SITE SEARCH

var portfolioPages = [

    {
        title: "Cover Page",
        url: "index.html",
        keywords: "cover welcome poster portfolio repa"
    },

    {
        title: "Home",
        url: "home.html",
        keywords: "home directory navigation archives sitemap"
    },

    {
        title: "Biodata",
        url: "biodata.html",
        keywords: "biodata about profile personal skills areefa"
    },

    {
        title: "Experience & Internship",
        url: "experience.html#work-experience",
        keywords: "experience internship MBR work multimedia"
    },

    {
        title: "Projects & Creative Works",
        url: "experience.html#projects-showcase",
        keywords: "projects website design video cataloguing portfolio"
    },

    {
        title: "Education",
        url: "education.html",
        keywords: "education UiTM university study diploma subjects"
    },

    {
        title: "Family",
        url: "family.html",
        keywords: "family parents brothers support"
    },

    {
        title: "Gallery & Music",
        url: "gallery.html",
        keywords: "gallery photos hobbies friends spotify youtube piano guitar"
    },

    {
        title: "Contact",
        url: "contact.html",
        keywords: "contact email social phone whatsapp"
    }

];


var searchForm = document.getElementById("siteSearchForm");

var searchInput = document.getElementById("siteSearch");

var searchResults = document.getElementById("searchResults");


if (searchForm && searchInput && searchResults) {

    searchForm.addEventListener("submit", function(event) {

        event.preventDefault();

        var query = searchInput.value.trim().toLowerCase();

        searchResults.textContent = "";

        if (!query) {

            searchResults.textContent = "Please enter a keyword.";

            return;

        }

        var matches = portfolioPages.filter(function(page) {

            return (page.title + " " + page.keywords)
                .toLowerCase()
                .indexOf(query) !== -1;

        });


        if (matches.length === 0) {

            searchResults.textContent =
                "No matching page found. Try another keyword.";

            return;

        }


        for (var i = 0; i < matches.length; i++) {

            var link = document.createElement("a");

            link.href = matches[i].url;

            link.textContent = matches[i].title;

            searchResults.appendChild(link);

        }

    });

}


// 3. PROJECT CATEGORY FILTER

var filterButtons = document.querySelectorAll(".filter-btn");

var projectCards = document.querySelectorAll(".project-card");


if (filterButtons.length > 0 && projectCards.length > 0) {

    for (var j = 0; j < filterButtons.length; j++) {

        filterButtons[j].addEventListener("click", function() {

            var selectedFilter = this.getAttribute("data-filter");


            for (var k = 0; k < filterButtons.length; k++) {

                filterButtons[k].classList.remove(
                    "active", "button-primary"
                );

                filterButtons[k].classList.add("button-secondary");

            }


            this.classList.add("active", "button-primary");

            this.classList.remove("button-secondary");


            for (var m = 0; m < projectCards.length; m++) {

                var cardCategory =
                    projectCards[m].getAttribute("data-category");

                if (
                    selectedFilter === "all" ||
                    cardCategory === selectedFilter
                ) {

                    projectCards[m].style.display = "";

                } else {

                    projectCards[m].style.display = "none";

                }

            }

        });

    }

}


// 4. HIGH CONTRAST ACCESSIBILITY TOGGLE

var contrastToggle = document.getElementById("contrastToggle");


if (contrastToggle) {

    contrastToggle.addEventListener("click", function() {

        var enabled =
            document.body.classList.toggle("high-contrast");

        contrastToggle.setAttribute(
            "aria-pressed",
            String(enabled)
        );

    });

}
