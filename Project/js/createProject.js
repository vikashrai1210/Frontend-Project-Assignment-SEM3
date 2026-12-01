var projectForm = document.getElementById("projectForm");
var message = document.getElementById("message");

projectForm.addEventListener("submit", function(event) {

    event.preventDefault();

    var name = document.getElementById("projectName").value;
    var description = document.getElementById("projectDescription").value;
    var category = document.getElementById("projectCategory").value;
    var technology = document.getElementById("projectTechnology").value;
    var github = document.getElementById("githubLink").value;
    var demo = document.getElementById("demoLink").value;

    if (name == "" || description == "" ||
        category == "" || technology == "") {

        message.innerText = "Please fill all required fields!";
        return;
    }

    var project = {
        name: name,
        description: description,
        category: category,
        technology: technology,
        github: github,
        demo: demo
    };

    var projects = JSON.parse(localStorage.getItem("myProjects")) || [];

    projects.push(project);

    localStorage.setItem("myProjects", JSON.stringify(projects));

    message.innerText = "Project submitted successfully!";

    projectForm.reset();

});
