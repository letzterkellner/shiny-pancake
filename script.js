
const door = document.getElementById("door");
const intro = document.getElementById("intro");
const openIntro = document.getElementById("open-intro");
const message = document.getElementById("message");

door.addEventListener("click", function() {

    door.classList.toggle("open");

    if (door.classList.contains("open")) {
        intro.hidden = true;
        openIntro.hidden = false;
        message.hidden = false;
    } else {
        intro.hidden = false;
        openIntro.hidden = true;
        message.hidden = true;
    }

});
