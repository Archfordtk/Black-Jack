let cardEl = document.getElementById("card-el")
let sumEl = document.getElementById("sum-el")
let message = document.getElementById("message")
let cards = [2,3,4,5,6,7,8,9,10,10,10,10,11]
let firstcard = cards[Math.floor(Math.random() * cards.length)]
let secondcard = cards[Math.floor(Math.random() * cards.length)]
let hasBlackjack = false

isAlive = true
sum = firstcard + secondcard

function startBtn(){


    if(sum <= 20){
        message.innerText = "would you like to pick another card"
    }else if(sum === 21 ){
        message.innerText = "Yessssss You have Black Jack"
        hasBlackjack = true
    }else{
        message.innerText = "You lost"
        isAlive = false
    }

}



function playBtn(){
    let newcard = cards[Math.floor(Math.random() * cards.length)]
    sum = sum + newcard
    sumEl.innerText = sum
    cardEl.innerText = firstcard + "    " + secondcard
    startBtn()
}

function restart(){
    if(sum > 21){

    }
}
