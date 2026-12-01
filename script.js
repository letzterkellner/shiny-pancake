

const door = document.getElementById("door");
const intro = document.getElementById("intro");
const message = document.getElementById("message");

door.addEventListener("click", function() {

    door.classList.add("open");

    intro.hidden = true;
    message.hidden = false;

});
