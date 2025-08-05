const music = new Audio('assets/audio/2.mp3');


const songs = [
    {
        id: 1,
        songName: ` ISHQ <br>
       <div class="subtitle">Gurnazar Chattha</div>`,
        poster: "assets/images/1.jfif"
    },
    {
        id: 2,
        songName: ` Tera Mera Rishta <br>
       <div class="subtitle">Jubin Nautiyal</div>`,
        poster: "assets/images/2.jfif"
    },
    {
        id: 3,
        songName: ` Pal Pal <br>
       <div class="subtitle">Imran Zahid</div>`,
        poster: "assets/images/3.jpg"
    },
    {
        id: 4,
        songName: ` My Journey <br>
       <div class="subtitle">Ali Sethi</div>`,
        poster: "assets/images/4.jfif"
    },
    {
        id: 5,
        songName: ` On My Way<br>
       <div class="subtitle">Ap Dhillon</div>`,
        poster: "assets/images/5.jfif"
    },
    {
        id: 6,
        songName: ` Qismat <br>
       <div class="subtitle">Gurinder Gill</div>`,
        poster: "assets/images/6.jfif"
    },
    {
        id: 7,
        songName: ` Chadte Jawani <br>
       <div class="subtitle">Shinda Khalon</div>`,
        poster: "assets/images/7.jfif"
    },
    {
        id: 8,
        songName: ` Russian Bandana <br>
       <div class="subtitle">Dhvani Bhanu</div>`,
        poster: "assets/images/8.jfif"
    },
    {
        id: 9,
        songName: ` Kiven Mukhre <br>
       <div class="subtitle">Gurnazar Chattha</div>`,
        poster: "assets/images/9.jfif"
    },
    {
        id: 10,
        songName: ` Laal Ghagra <br>
       <div class="subtitle">Rahat Fateh Ali</div>`,
        poster: "assets/images/10.jfif"
    },
    {
        id: 11,
        songName: ` Muala Mere <br>
       <div class="subtitle">Gurnazar Chattha</div>`,
        poster: "assets/images/11.jfif"
    },
    {
        id: 12,
        songName: ` Meri Zindagi <br>
       <div class="subtitle">Gurnazar Chattha</div>`,
        poster: "assets/images/12.jfif"
    },
    {
        id: 13,
        songName: ` Naam Chale <br>
       <div class="subtitle">Gurnazar Chattha</div>`,
        poster: "assets/images/13.jfif"
    },
    {
        id: 14,
        songName: ` Dil Ke Chean <br>
       <div class="subtitle">Gurnazar Chattha</div>`,
        poster: "assets/images/14.jfif"
    },
    {
        id: 15,
        songName: ` Parenday <br>
       <div class="subtitle">Gurnazar Chattha</div>`,
        poster: "assets/images/15.jfif"
    },
    {
        id: 16,
        songName: ` Sadi Gali <br>
       <div class="subtitle">Gurnazar Chattha</div>`,
        poster: "assets/images/16.jfif"
    },
    {
        id: 17,
        songName: ` Saiyaara <br>
       <div class="subtitle">Gurnazar Chattha</div>`,
        poster: "assets/images/17.jfif"
    },
    {
        id: 18,
        songName: ` Sochta Hun <br>
       <div class="subtitle">Gurnazar Chattha</div>`,
        poster: "assets/images/18.jfif"
    },
    {
        id: 19,
        songName: ` Sun Sathiya <br>
       <div class="subtitle">Gurnazar Chattha</div>`,
        poster: "assets/images/19.jfif"
    },
    {
        id: 20,
        songName: ` Tera Kasoor <br>
       <div class="subtitle">Gurnazar Chattha</div>`,
        poster: "assets/images/20.jfif"
    },
    {
        id: 21,
        songName: ` Tera Roop <br>
       <div class="subtitle">Gurnazar Chattha</div>`,
        poster: "assets/images/21.jfif"
    },
    {
        id: 22,
        songName: ` Yeh Wada Raha <br>
       <div class="subtitle">Gurnazar Chattha</div>`,
        poster: "assets/images/22.jfif"
    },
]


Array.from(document.getElementsByClassName('songItem')).forEach((e, i) => {
    e.getElementsByTagName('img')[0].src = songs[i].poster;
    e.getElementsByTagName('h5')[0].innerHTML = songs[i].songName;
});

let masterPlay = document.getElementById('masterPlay');
let wave = document.getElementById('wave');

masterPlay.addEventListener('click', () => {
    if (music.paused || music.currentTime <= 0) {
        music.play();
        wave.classList.add('active1');
        masterPlay.classList.remove('bi-play-circle-fill');
        masterPlay.classList.add('bi-pause-circle-fill');
    }
    else {
        music.pause();
        wave.classList.remove('active1');
        masterPlay.classList.add('bi-play-circle-fill');
        masterPlay.classList.remove('bi-pause-circle-fill');
    }
});



const makeAllPlays = () => {
    Array.from(document.getElementsByClassName('playlistPlay')).forEach((el) => {
        el.classList.add('bi-play-circle-fill');
        el.classList.remove('bi-pause-circle-fill');
    });
};


const makeAllBackground = () => {
    Array.from(document.getElementsByClassName('songItem')).forEach((el) => {
        el.style.background = 'rgb(105, 105, 105, .0)';
    });
};


let index = 0;
let poster_master_play = document.getElementById('poster_master_play');
let download_music = document.getElementById('download_music');
let title = document.getElementById('title');
Array.from(document.getElementsByClassName('playlistPlay')).forEach((e) => {
    e.addEventListener('click', (el) => {
        index = el.target.id;
        music.src = `assets/audio/${index}.mp3`;
        music.play();
        masterPlay.classList.remove('bi-play-circle-fill');
        masterPlay.classList.add('bi-pause-circle-fill');

        download_music.href = `assets/audio/${index}.mp3`;

        let songTitles = songs.filter((els) => {
            return els.id == index;
        });

        songTitles.forEach(elss => {
            let { songName, poster } = elss;
            title.innerHTML = songName;
            poster_master_play.src = poster;

            let cleanTitle = songName
                .replace(/<br>/g, ' ')
                .replace(/<[^>]*>?/gm, '')
                .trim();

            // let filePath = `assets/audio/${index}.mp3`;
            // download_music.href = filePath;
            // download_music.setAttribute('download', `${cleanTitle}.mp3`);


            download_music.href = `assets/audio/${index}.mp3`;
            download_music.setAttribute('download', `${cleanTitle}.mp3`);
        });

        makeAllBackground();
        Array.from(document.getElementsByClassName('songItem'))[index - 1].style.background = "rgb(105, 105, 105, .4)";

        makeAllPlays();
        el.target.classList.remove('bi-play-circle-fill');
        el.target.classList.add('bi-pause-circle-fill');
        wave.classList.add('active1');
    });
})


let currentStart = document.getElementById('currentStart');
let currentEnd = document.getElementById('currentEnd');
let seek = document.getElementById('seek');
let bar2 = document.getElementById('bar2');
let dot = document.getElementsByClassName('dot')[0];

music.addEventListener('timeupdate', () => {
    let music_curr = music.currentTime;
    let music_dur = music.duration;

    let min1 = Math.floor(music_dur / 60);
    let sec1 = Math.floor(music_dur % 60);
    if (sec1 < 10) sec1 = `0${sec1}`;
    currentEnd.innerText = `${min1}:${sec1}`;

    let min2 = Math.floor(music_curr / 60);
    let sec2 = Math.floor(music_curr % 60);
    if (sec2 < 10) sec2 = `0${sec2}`;
    currentStart.innerText = `${min2}:${sec2}`;

    let progressBar = parseInt((music_curr / music_dur) * 100);
    seek.value = progressBar;
    bar2.style.width = `${progressBar}%`;
    dot.style.left = `${progressBar}%`;
});

seek.addEventListener('change', () => {
    music.currentTime = seek.value * music.duration / 100;
});


let vol_icon = document.getElementById('vol_icon');
let vol = document.getElementById('vol');
let vol_bar = document.getElementsByClassName('vol_bar')[0];
let vol_dot = document.getElementById('vol_dot');


vol.addEventListener('change', () => {
    if (vol.value == 0) {
        vol_icon.classList.remove('bi-volume-up-fill');
        vol_icon.classList.remove('bi-volume-down-fill');
        vol_icon.classList.add('bi-volume-off-fill');
    }
    if (vol.value > 0) {
        vol_icon.classList.remove('bi-volume-up-fill');
        vol_icon.classList.add('bi-volume-down-fill');
        vol_icon.classList.remove('bi-volume-off-fill');
    }
    if (vol.value > 50) {
        vol_icon.classList.add('bi-volume-up-fill');
        vol_icon.classList.remove('bi-volume-down-fill');
        vol_icon.classList.remove('bi-volume-off-fill');
    }

    let vol_a = vol.value;
    vol_bar.style.width = `${vol_a}%`;
    vol_dot.style.left = `${vol_a}%`;
    music.volume = vol_a / 100;
});


let back = document.getElementById('back');
let next = document.getElementById('next');

back.addEventListener('click', () => {
    index -= 1;

    if (index < 1) {
        index = Array.from(document.getElementsByClassName('songItem')).length;
    }

    music.src = `assets/audio/${index}.mp3`;
    music.play();
    masterPlay.classList.remove('bi-play-circle-fill');
    masterPlay.classList.add('bi-pause-circle-fill');

    let songTitles = songs.filter((els) => {
        return els.id == index;
    });

    songTitles.forEach(elss => {
        let { songName, poster } = elss;
        title.innerHTML = songName;
        poster_master_play.src = poster;
    });

    makeAllBackground();
    Array.from(document.getElementsByClassName('songItem'))[index - 1].style.background = "rgb(105, 105, 105, .1)";

    makeAllPlays();
    el.target.classList.remove('bi-play-circle-fill');
    el.target.classList.add('bi-pause-circle-fill');
    wave.classList.add('active1');
});


next.addEventListener('click', () => {
    index++;
    if (index > Array.from(document.getElementsByClassName('songItem')).length) {
        index = 1;
    }

    music.src = `assets/audio/${index}.mp3`;
    music.play();
    masterPlay.classList.remove('bi-play-circle-fill');
    masterPlay.classList.add('bi-pause-circle-fill');

    let songTitles = songs.filter((els) => {
        return els.id == index;
    });

    songTitles.forEach(elss => {
        let { songName, poster } = elss;
        title.innerHTML = songName;
        poster_master_play.src = poster;
    });

    makeAllBackground();
    Array.from(document.getElementsByClassName('songItem'))[index - 1].style.background = "rgb(105, 105, 105, .1)";

    makeAllPlays();
    el.target.classList.remove('bi-play-circle-fill');
    el.target.classList.add('bi-pause-circle-fill');
    wave.classList.add('active1');
});










let pop_song_left = document.getElementById('pop_song_left');
let pop_song_right = document.getElementById('pop_song_right');
let pop_song = document.getElementsByClassName('pop_song')[0];


pop_song_right.addEventListener('click', () => {
    pop_song.scrollLeft += 270;
});

pop_song_left.addEventListener('click', () => {
    pop_song.scrollLeft -= 270;
});



let pop_art_left = document.getElementById('pop_art_left');
let pop_art_right = document.getElementById('pop_art_right');
let item = document.getElementsByClassName('item')[0];


pop_art_right.addEventListener('click', () => {
    item.scrollLeft += 330;
});

pop_art_left.addEventListener('click', () => {
    item.scrollLeft -= 330;
});



// const sr = ScrollReveal({
//     origin: 'top',
//     distance: '60px',
//     duration: 4000,
//     delay: 300,

// })

// sr.reveal('.menu_side')
// // sr.reveal('.right-cont', { origin: 'right' })
// // sr.reveal('.logo, .nav-list', { origin: 'top' })





























