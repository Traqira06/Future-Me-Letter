/* background music */

const backgroundMusic = new Audio("audio/music.mp3");

backgroundMusic.loop = true;

backgroundMusic.volume = 0.35;

function playMusic() {
    backgroundMusic.play().catch(error => {
        console.log("Music playback requires user interaction.");
    });
}

/* save music position and playback across pages */

window.addEventListener("beforeunload", function () {
    sessionStorage.setItem("musicTime", backgroundMusic.currentTime);
    sessionStorage.setItem("musicPlaying", "true");
});

/* restore music when navigating to another page */

window.addEventListener("DOMContentLoaded", function () {

    const savedTime = sessionStorage.getItem("musicTime");

    if (savedTime) {
        backgroundMusic.currentTime = parseFloat(savedTime);
    }

    if (sessionStorage.getItem("musicPlaying") === "true") {
        playMusic();
    }

});