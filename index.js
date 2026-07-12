let homeScore = document.getElementById("home-score")
let guestScore = document.getElementById("guest-score")

let home = 12
let guest = 5

function plus1() {
    home += 1
    homeScore.textContent = home
}

function plus2() {
    home += 2
    homeScore.textContent = home
}

function plus3() {
    home += 3
    homeScore.textContent = home
}

function plu1() {
    guest += 1
    guestScore.textContent = guest
}

function plu2() {
    guest += 2
    guestScore.textContent = guest
}

function plu3() {
    guest += 3
    guestScore.textContent = guest
}