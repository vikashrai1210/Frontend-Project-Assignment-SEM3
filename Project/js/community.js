
var searchInput = document.getElementById("searchInput");
var cards = document.getElementsByClassName("member-card");
var noResults = document.getElementById("noResults");

var selectedCategory = "all";

// Search Members
searchInput.addEventListener("keyup", function() {
    showMembers();
});

// Category Filter
function filterMembers(category) {
    selectedCategory = category;
    showMembers();
}

// Display Members
function showMembers() {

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

// Connect Button
function connectMember(button) {

    if (button.innerText == "Connect") {
        button.innerText = "Connected";
        button.style.backgroundColor = "#143a2a";
        button.style.color = "#20e890";
    }
    else {
        button.innerText = "Connect";
        button.style.backgroundColor = "#20e890";
        button.style.color = "#061a14";
    }
}
