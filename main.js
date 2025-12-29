//elementlere js uzerinden ulasmak
const prevButton = document.getElementById("prev");
const nextButton = document.getElementById("next");
const repeatButton = document.getElementById("repeat");
const shuffleButton = document.getElementById("shuffle");
const audio = document.getElementById("audio");
const songImage = document.getElementById("song-image");
const songName = document.getElementById("song-name");
const songArtist = document.getElementById("song-artist");
const pauseButton = document.getElementById("pause");
const playButton = document.getElementById("play");
const playListButton = document.getElementById("playlist");
const maxDuration = document.getElementById("max-duration");
const currentTimeRef = document.getElementById("current-time");
const progressBar = document.getElementById("progress-bar");
const playListContainer = document.getElementById("playlist-container");
const closeButton = document.getElementById("close-button");
const playListSongs = document.getElementById("playlist-songs");
const currentProgress = document.getElementById("current-progress");

//SIRA
let index;

//DÖNGÜ OLUŞTURURUZ.
let loop = true;

//MÜZİK LİSTESİ
const songsList = [
  {
    name: "Calm",
    link: "./assets/calm.mp3",
    artist: "AI Generated",
    image: "assets/calm.jpg",
  },
  {
    name: "Festival",
    link: "assets/festival.mp3",
    artist: "AI Generated",
    image: "assets/festival.jpg",
  },
  {
    name: "Happy",
    link: "assets/happy.mp3",
    artist: "AI Generated",
    image: "assets/happy.jpg",
  },
  {
    name: "Perfect",
    link: "assets/perfect.mp3",
    artist: "AI Generated",
    image: "assets/perfect.jpg",
  },
  {
    name: "Pop Dance",
    link: "assets/popdance.mp3",
    artist: "AI Generated",
    image: "assets/popdance.jpg",
  },
];

//ŞARKI/MÜZİK ATAMA (ARRAY İÇİNDEKİ ELEMANLARI İNDEX (SIRA NUMARASI) İLE ÇAĞIRIRIZ)
const setSong = (arrayIndex) => {
  console.log(arrayIndex);

  let { name, link, artist, image } = songsList[arrayIndex];

  /*
    let name1 = songsList[arrayIndex].name
    let link1 = songsList[arrayIndex].link
    */

  audio.src = link;
  songName.innerHTML = name; 
  songArtist.innerHTML = artist;
  songImage.src = image;

  audio.onloadeddata = () => {
    maxDuration.innerText = timeFormatter(audio.duration);
  };

  playListContainer.classList.add("hide");

  playAudio();
};

//HER SANİYE DEĞİŞTİĞİNDE
audio.addEventListener("timeupdate", () => {
  currentTimeRef.innerText = timeFormatter(audio.currentTime);

  let value = (audio.currentTime / audio.duration.toFixed(3)) * 100 + "%";
  currentProgress.style.width = value;
});

//BAR A HER TIKLANDIĞINDA
progressBar.addEventListener("click", (event) => {
  //BAŞLANGIÇ
  let coordStart = progressBar.getBoundingClientRect().left;

  let coordEnd = event.clientX;

  let progress = (coordEnd - coordStart) / progressBar.offsetWidth;

  currentProgress.style.width = progress * 100 + "%";
  audio.currentTime = progress * audio.duration;

  playAudio();
});

//SARKI BİTTİĞİNDE
audio.onended = () => {
  nextSong();
};

//MIX MODUNDA KARIŞTIRA TIKLANINCA
shuffleButton.addEventListener("click", () => {
  if (shuffleButton.classList.contains("active")) {
    shuffleButton.classList.remove("active");
    loop = true;
  } else {
    shuffleButton.classList.add("active");
    loop = false;
  }
});

//DÖNGÜ BUTONUNA TIKLANDIĞINDA
repeatButton.addEventListener("click", () => {
  if (repeatButton.classList.contains("active")) {
    repeatButton.classList.remove("active");
    loop = false;
  } else {
    repeatButton.classList.add("active");
    loop = true;
  }
});

//SARKI BAŞLASIN
const playAudio = () => {
  audio.play();
  playButton.classList.add("hide");
  pauseButton.classList.remove("hide");
};

//SARKIYI DURDUR
const pauseAudio = () => {
  audio.pause();
  playButton.classList.remove("hide");
  pauseButton.classList.add("hide");
};

//SONRAKI SARKIYA GEC
const nextSong = () => {
  if (loop) {
    if (index == songsList.length - 1) {
      index = 0;
    } else {
      index = index + 1;
    }
  } else {
    let randIndex = Math.floor(Math.random() * songsList.length);
    index = randIndex;
  }

  setSong(index);
};

//ÖNCEKİ SARKI
const previousSong = () => {
  if (index > 0) {
    index = index - 1;
  } else {
    index = songsList.length - 1;
  }
  setSong(index);
};

//ZAMAN FORMATI OLUŞTURMA
const timeFormatter = (timeInput) => {
  let minute = Math.floor(timeInput / 60); //
  minute = minute < 10 ? "0" + minute : minute;
  let second = Math.floor(timeInput % 60);
  second = second < 10 ? "0" + second : second;
  return `${minute}:${second}`;
};

//ŞARKI LİSTESİ OLUŞTURMA
const initializePlayList = () => {
  for (const i in songsList) {
    playListSongs.innerHTML += `<li class="playlistSong"
            onclick="setSong(${i})">
                <div class="playlist-image-container">
                    <img src="${songsList[i].image}" />
                </div>
                <div class="playlist-song-details">
                    <span id="playlist-song-name">
                        ${songsList[i].name}
                    </span>
                    <span id="playlist-song-artist-album">
                        ${songsList[i].artist}
                    </span>
                </div>
            </li> `;
  }
};

//KAPATMA TUŞUNA TIKLANDIĞINDA
closeButton.addEventListener("click", () => {
  playListContainer.classList.add("hide");
});

//ŞARKI LİSTESİNİ GÖRÜNÜR YAPMA
playListButton.addEventListener("click", () => {
  playListContainer.classList.remove("hide");
});

//DİNLEYİCİLER EKLEME
playButton.addEventListener("click", playAudio);

//ŞARKIYI DURDUR
pauseButton.addEventListener("click", pauseAudio);

//SIRADAKİ BUTON
nextButton.addEventListener("click", nextSong);

//ÖNCEKİ BUTON
prevButton.addEventListener("click", previousSong);

//EKRAN YÜKLENDİKTEN SONRA,İLK
window.onload = () => {
  index = 1;
  setSong(index);
  pauseAudio();
  initializePlayList();
};
