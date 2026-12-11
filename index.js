const song = document.getElementById("birthdaySong");

function showNote() {
    document.getElementById("notePopup").hidden = false;
    song.play();
}