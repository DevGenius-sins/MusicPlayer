
console.log("Welcome to your own Music Player");

let isShuffling = false;
let isLooping = false;
let songIndex = 0;

let audioElement = new Audio();

let masterPlay = document.getElementById("masterplay");
let myProgressBar = document.getElementById("myProgressBar");
let gif = document.getElementById("gif");
let masterSongName = document.getElementById("masterSongName");
let container = document.getElementById("songItemContainer");

// Cover extensions
const coverExtensions = {
    1: "png",
    2: "jpg",
    3: "avif",
    4: "jpg"
};

// Format song title (supports MP3, M4A and WEBM)
function formatTitle(fileName) {
    let rawName = fileName
        .replace(/^\d+-/, "")
        .replace(/\.[^.]+$/, "");

    return rawName
        .replace(/_/g, " ")
        .replace(/\s+/g, " ")
        .trim()
        .replace(/\b\w/g, letter => letter.toUpperCase());
}

// Song filenames
const songFileNames = [
    "1-Alibi.m4a",
    "1-Abhi Na Jao Chhod Kar.mp3",
    "2-Blood Water.webm",
    "2-Bahon Mein Chale Aao.mp3",
    "3-Chann.mp3",
    "3-I wanna be yours.webm",
    "4-Chhu Kar Mere Manko.mp3",
    "4-Sparkle.m4a",
    "5-Courtesy Call.webm",
    "5-Hum Tere Pyar Mein.mp3",
    "6-Cherri Cherri Lady.m4a",
    "6-ISHQ MUBARAK.mp3",
    "7-I wanna be your Slave.m4a",
    "7-Jane Woh Kaise Log The.mp3",
    "8-Jalebi Baby.m4a",
    "8-Lag Ja Gale Ki Phir Ye Haseen Raat Ho Na.mp3",
    "9-Sanson ki Mala.webm",
    "9-MAIN WOH CHAAND.mp3",
    "10-Millionaire.m4a",
    "10-MERI ZINDAGI HAI TU.mp3",
    "11-Sau Tarah ke.webm",
    "11-Pal.mp3",
    "12-Move.m4a",
    "12-Phoolon Ke Rang Se.mp3",
    "13-Paro.m4a",
    "13-Sunn Raha Hai Na Tu.mp3",
    "14-Toh Dishoom.webm",
    "14-Tum Hi Ho.mp3",
    "15-Ek Aisa Woh Jaha tha.webm",
    "15-Unko Bhi Humse Mohabbat Ho Zaroori To Nahin.mp3",
    "16-Popular.m4a",
    "17-Choose Your Fighter.webm",
    "18-SweetHeart.m4a",
    "19-People.webm",
    "20-Night.m4a",
    "21-Blue Bird.webm",
    "22-We'll Be Alright.webm",
    "23-Grand Escape.webm",
    "24-Shinunoga E-wa.webm",
    "25-Suzume.webm",
    "26-Die with a Smile.webm",
    "27-HoneyPie.webm",
    "28-Rise UP.webm",
    "29-Dard Aur Dava.webm",
    "30-Perfect.webm",
    "31-Favorite.webm",
    "32-Line without a Hook.webm",
    "33-Zindagi bata de.webm",
    "34-Jhol.webm",
    "35-Khata.webm",
    "36-Soulmate.webm",
    "37-Zinda.webm",
    "38-Aakhri Saans.webm",
    "39-Paaro.webm",
    "40-Paro by Aditya Rikhari.webm",
    "41-Krishna ki Chetavani.webm",
    "42-Izhaar.webm",
    "43-Izhaar Valentine Special.webm",
    "44-She Dont Give A.webm",
    "45-Suniyan Suniyan.webm",
    "46-Sahiba.webm",
    "47-Katsuri.webm",
    "48-Pal.webm",
    "49-Cheap Thrills X  Saathiyaa.webm",
    "50- Saathiyaa.webm",
    "51-Let me down Slowly.webm",
    "52-Let Me Love You x Tum Hi Ho.webm",
    "53-Tum Hi ho.webm",
    "54-Kya Mujhe Pyaar hai.webm",
    "55-Mann Mera.webm",
    "56-Tu Junooniyat.webm",
    "57-Maan Meri Jaan.webm"
];

// Songs array
let songs = [];

// Generate playlist
songFileNames.forEach((fileName, i) => {

    const songTitle = formatTitle(fileName);
    const filePath = `songs/${fileName}`;

    const coverNum = (i % 4) + 1;
    const coverExt = coverExtensions[coverNum];
    const coverPath = `covers/${coverNum}.${coverExt}`;

    const song = {
        songName: songTitle,
        filePath: filePath,
        coverPath: coverPath
    };

    songs.push(song);

    const songItem = document.createElement("div");

    songItem.className = "songItem";
    songItem.setAttribute("data-index", i);

    songItem.innerHTML = `
        <img src="${coverPath}" alt="${songTitle}">
        <span class="songname">${songTitle}</span>

        <span class="songlistplay">
            <span class="timestamp">
                00:00
                <i class="far songItemPlay fa-play-circle"></i>
            </span>
        </span>

        <a class="downloadBtn" href="${filePath}" download>
            <i class="fa fa-download"></i>
        </a>
    `;

    container.appendChild(songItem);
});

// Reset all play icons
function makeAllPlays() {

    document.querySelectorAll(".songItemPlay").forEach(el => {
        el.classList.remove("fa-pause-circle");
        el.classList.add("fa-play-circle");
    });

}

// Update play icons
function updatePlayIcons() {

    makeAllPlays();

    const currentPlayBtn =
        document.querySelectorAll(".songItemPlay")[songIndex];

    if (currentPlayBtn && !audioElement.paused) {
        currentPlayBtn.classList.remove("fa-play-circle");
        currentPlayBtn.classList.add("fa-pause-circle");
    }

}

// Load current song
function loadCurrentSong() {

    if (!songs.length) return;

    audioElement.src = songs[songIndex].filePath;

    masterSongName.innerText = songs[songIndex].songName;

    audioElement.currentTime = 0;

    gif.style.opacity = 0;

    masterPlay.classList.remove("fa-pause-circle");
    masterPlay.classList.add("fa-play-circle");

    makeAllPlays();

}

// Play current song
async function playCurrentSong() {

    if (!songs.length) return;

    audioElement.src = songs[songIndex].filePath;

    masterSongName.innerText = songs[songIndex].songName;

    audioElement.currentTime = 0;

    try {

        await audioElement.play();

        gif.style.opacity = 1;

        masterPlay.classList.remove("fa-play-circle");
        masterPlay.classList.add("fa-pause-circle");

        updatePlayIcons();

    } catch (error) {

        console.error("Unable to play song:", error);

        gif.style.opacity = 0;

        masterPlay.classList.remove("fa-pause-circle");
        masterPlay.classList.add("fa-play-circle");

        alert("Unable to play this song. Check the filename and audio format.");

    }

}

// Play / Pause master button
masterPlay.addEventListener("click", async () => {

    if (audioElement.paused) {

        try {

            if (!audioElement.src) {
                await playCurrentSong();
            } else {
                await audioElement.play();

                gif.style.opacity = 1;

                masterPlay.classList.remove("fa-play-circle");
                masterPlay.classList.add("fa-pause-circle");

                updatePlayIcons();
            }

        } catch (error) {
            console.error("Playback error:", error);
        }

    } else {

        audioElement.pause();

        gif.style.opacity = 0;

        masterPlay.classList.remove("fa-pause-circle");
        masterPlay.classList.add("fa-play-circle");

        makeAllPlays();

    }

});

// Song list click event
container.addEventListener("click", (e) => {

    // Prevent download clicks from triggering playback
    if (e.target.closest(".downloadBtn")) return;

    const item = e.target.closest(".songItem");

    if (!item) return;

    const index = Number(item.getAttribute("data-index"));

    if (!Number.isInteger(index) || index < 0 || index >= songs.length) {
        return;
    }

    songIndex = index;

    playCurrentSong();

});

// Progress bar update
audioElement.addEventListener("timeupdate", () => {

    if (audioElement.duration && Number.isFinite(audioElement.duration)) {

        const progress =
            (audioElement.currentTime / audioElement.duration) * 100;

        myProgressBar.value = progress;

    }

});

// Seek song
myProgressBar.addEventListener("input", () => {

    if (audioElement.duration && Number.isFinite(audioElement.duration)) {

        audioElement.currentTime =
            (myProgressBar.value / 100) * audioElement.duration;

    }

});

// Format time
function formatTime(seconds) {

    if (!Number.isFinite(seconds)) return "00:00";

    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = Math.floor(seconds % 60);

    return `${String(minutes).padStart(2, "0")}:${String(remainingSeconds).padStart(2, "0")}`;

}

// Update song duration
audioElement.addEventListener("loadedmetadata", () => {

    const currentItem =
        document.querySelectorAll(".songItem")[songIndex];

    if (currentItem) {

        const timestamp = currentItem.querySelector(".timestamp");

        timestamp.firstChild.textContent =
            formatTime(audioElement.duration) + " ";

    }

});

// Next song
document.getElementById("next").addEventListener("click", () => {

    if (isShuffling) {

        let randomIndex;

        do {
            randomIndex = Math.floor(Math.random() * songs.length);
        } while (songs.length > 1 && randomIndex === songIndex);

        songIndex = randomIndex;

    } else {

        songIndex = (songIndex + 1) % songs.length;

    }

    playCurrentSong();

});

// Previous song
document.getElementById("previous").addEventListener("click", () => {

    songIndex =
        songIndex <= 0 ? songs.length - 1 : songIndex - 1;

    playCurrentSong();

});

// Shuffle
document.getElementById("shuffle").addEventListener("click", () => {

    isShuffling = !isShuffling;

    document.getElementById("shuffle").classList.toggle("active", isShuffling);

});

// Loop
document.getElementById("loop").addEventListener("click", () => {

    isLooping = !isLooping;

    audioElement.loop = isLooping;

    document.getElementById("loop").classList.toggle("active", isLooping);

});

// Automatically play next song
audioElement.addEventListener("ended", () => {

    if (isLooping) return;

    if (isShuffling) {

        let randomIndex;

        do {
            randomIndex = Math.floor(Math.random() * songs.length);
        } while (songs.length > 1 && randomIndex === songIndex);

        songIndex = randomIndex;

    } else {

        songIndex = (songIndex + 1) % songs.length;

    }

    playCurrentSong();

});

// Initialize player
window.addEventListener("DOMContentLoaded", () => {

    loadCurrentSong();

});
