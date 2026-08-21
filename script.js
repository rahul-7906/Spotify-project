console.log("Spotify");

// Initialise the variables
let songIndex = 0;
let audioElement = new Audio('1.mp3');
let masterPlay = document.querySelector(".masterPlay");
let myProgressBar = document.getElementById("myProgressBar");
let gif = document.getElementById("gif");
let masterSongName = document.getElementById("masterSongName");
let songItems = document.querySelectorAll(".songItem");

const setMasterPlayState = (isPlaying) => {
    masterPlay.classList.toggle('fa-circle-pause', isPlaying);
    masterPlay.classList.toggle('fa-pause-circle', isPlaying);
    masterPlay.classList.toggle('fa-circle-play', !isPlaying);
    masterPlay.classList.toggle('fa-play-circle', !isPlaying);
    gif.style.opacity = isPlaying ? 1 : 0;
};

let songs = [
    {songName: "Warriyo - Mortals ", filePath: "1.mp3", coverPath: "1.jpg"},
    {songName: "Cielo - Huma-Huma", filePath: "2.mp3", coverPath: "2.jpg"},
    {songName: "DEAF KEV - Invincible-320k", filePath: "3.mp3", coverPath: "3.jpg"},
    {songName: "Different Heaven & EH!DE - My Heart-320k", filePath: "4.mp3", coverPath: "4.jpg"},
    {songName: "Janji-Heroes-Tonight-feat-Johnning", filePath: "5.mp3", coverPath: "5.jpg"},
    {songName: "Rabba - Salam-e-Ishq", filePath: "6.mp3", coverPath: "6.jpg"},
    {songName: "Sakhiyaan - Salam-e-Ishq", filePath: "7.mp3", coverPath: "7.jpg"},
    {songName: "Bhula Dena - Salam-e-Ishq", filePath: "8.mp3", coverPath: "8.jpg"},
    {songName: "Tumhari Kasam - Salam-e-Ishq", filePath: "9.mp3", coverPath: "9.jpg"}
];

//


//Handle play/pause click
masterPlay.addEventListener("click",()=>{
    if(audioElement.paused || audioElement.currentTime<=0){
        audioElement.play();
    }else{
        audioElement.pause();
    }
});

audioElement.addEventListener('play', () => setMasterPlayState(true));
audioElement.addEventListener('pause', () => setMasterPlayState(false));
audioElement.addEventListener('ended', () => setMasterPlayState(false));

//for time update
audioElement.addEventListener('timeupdate',()=>{
    if (audioElement.duration) {
        let progress = parseInt((audioElement.currentTime / audioElement.duration) * 100);
        myProgressBar.value = progress;
    }
})

myProgressBar.addEventListener('input', () => {
    if (audioElement.duration) {
        audioElement.currentTime = (myProgressBar.value / 100) * audioElement.duration;
    }
});


songItems.forEach((element,i)=> {
    console.log(element,i);
    element.querySelector("img").src=songs[i].coverPath;
    element.querySelector(".songName").innerText=songs[i].songName;
});

const makeAllPlays = () => {
    Array.from(document.getElementsByClassName('songItemPlay')).forEach((element) => {
        element.classList.remove('fa-circle-pause', 'fa-pause-circle');
        element.classList.add('fa-circle-play');

    });
};

Array.from(document.getElementsByClassName('songItemPlay')).forEach((element) => {
    element.addEventListener('click', (e) => {
        makeAllPlays();
        songIndex = parseInt(e.target.id);
        
        // Update clicked item icon
        e.target.classList.remove('fa-circle-play', 'fa-play-circle');
        e.target.classList.add('fa-circle-pause', 'fa-pause-circle');

        // Play selected audio (using direct file path without 'songs/' subfolder)
        audioElement.src = `${songIndex + 1}.mp3`;
        masterSongName.innerText = songs[songIndex].songName;
        audioElement.currentTime = 0;
        audioElement.play();
    });
});

// Next button listener
document.getElementById('next').addEventListener('click', () => {
    if (songIndex >= 8) {
        songIndex = 0;
    } else {
        songIndex += 1;
    }
    audioElement.src = `${songIndex + 1}.mp3`;
    masterSongName.innerText = songs[songIndex].songName;
    audioElement.currentTime = 0;
    audioElement.play();
});

// Previous button listener
document.getElementById('previous').addEventListener('click', () => {
    if (songIndex <= 0) {
        songIndex = 0;
    } else {
        songIndex -= 1;
    }
    audioElement.src = `${songIndex + 1}.mp3`;
    masterSongName.innerText = songs[songIndex].songName;
    audioElement.currentTime = 0;
    audioElement.play();
});