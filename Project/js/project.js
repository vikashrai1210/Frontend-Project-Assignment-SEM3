var searchInput = document.getElementById("searchInput");
var cards = document.getElementsByClassName("project-card");
var noResults = document.getElementById("noResults");

var selectedCategory = "all";

// Search Function
searchInput.addEventListener("keyup", function() {
    showProjects();
});

// Category Filter
function filterCategory(category) {
    selectedCategory = category;
    showProjects();
}

// Display Projects
function showProjects() {

    var searchValue = searchInput.value.toLowerCase();
    var count = 0;

    for (var i = 0; i < cards.length; i++) {

        var cardText = cards[i].innerText.toLowerCase();
        var cardCategory = cards[i].getAttribute("data-category");

        var searchMatch = cardText.includes(searchValue);

        var categoryMatch = (
            selectedCategory == "all" ||
            cardCategory == selectedCategory
        );

        if (searchMatch && categoryMatch) {
            cards[i].style.display = "block";
            count++;
        }
        else {
            cards[i].style.display = "none";
        }
    }

    if (count == 0) {
        noResults.style.display = "block";
    }
    else {
        noResults.style.display = "none";
    }
}
