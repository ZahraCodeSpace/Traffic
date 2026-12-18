//////////////////// گرفتن عناصر ////////////////////

const startGame = document.getElementById("startGame")
const startPopup = document.getElementById("startPopup")

const player = document.getElementById("player")
const carsArea = document.getElementById("carsArea")

const score = document.getElementById("score")
const level = document.getElementById("level")

const heart1 = document.getElementById("heart1")
const heart2 = document.getElementById("heart2")
const heart3 = document.getElementById("heart3")

const leftButton = document.getElementById("leftButton")
const rightButton = document.getElementById("rightButton")

const gameOver = document.getElementById("gameOver")
const gameWin = document.getElementById("gameWin")

const finalScore = document.getElementById("finalScore")
const winScore = document.getElementById("winScore")

const restartGame = document.getElementById("restartGame")
const restartWin = document.getElementById("restartWin")


//////////////////// متغیرهای بازی ////////////////////

let gameStarted = false
let gameover = false
let gamewin = false

let livenum = 3
let scorenum = 0

let carPosition = 37.5

let speed = 4
let gameLevel = 1

let hit = false
let carCounter = 0



//////////////////////////////////// شروع بازی ////////////////////////////////

startGame.addEventListener("click",  ()=> {

    startPopup.classList.add("hidden")////پنجره شروع بازی رو مخفی می‌کنیم///

    gameStarted = true //// مشخص می‌کنیم که بازی شروع شده/////


    //////////////////////////// انتخاب تصادفی تعداد ماشین‌ها ///////////////////////////////

    let randomCarCount =  Math.floor(Math.random() * 4) + 1


    //////////////////// ساخت ماشین‌ها ////////////////////

    for ( let i = 0; i < randomCarCount; i++) {  //به اندازه ماشین ها حلقه میزنیم///

        createEnemyCar() // تابع ساخت ماشین رندوم رو اجرا می‌کنیم ///

    }


    gameLoop() // حلقه اصلی بازی رو اجرا می‌کنیم //

})



///////////////////////////// حرکت ماشین بازیکن به چپ ////////////////////////////

function moveLeft() {

    if (gameStarted == false) { //هاگه بازی هنوز شروع نشده باشد//
        return // زمان رو متوقف میکنیم //
    }

    if (gameover == true || gamewin == true) {  // اگه بازی تمام شده باشه یا برنده شده باشیم//
        return // تابع رو متوقف میکنیم //
    }

    carPosition -= 25  

    if (carPosition <= 12.5) {
        carPosition = 12.5 // موقعیت ماشین روی عدد هنگه مبداذیم تا از جاده بیرئن نره //
    }

    player.style.left = carPosition + "%"

}



///////////////////////////// حرکت ماشین بازیکن به راست //////////////////////////////
/////مثل تابع بالا است////
function moveRight() {

    if (gameStarted == false) {
        return
    }

    if (gameover == true || gamewin == true) {
        return
    }

    carPosition += 25

    if (carPosition >= 87.5) {
        carPosition = 87.5
    }

    player.style.left = carPosition + "%"

}



/////////////////////////////////  کیبورد ////////////////////////////

window.addEventListener("keydown", (e) => { 

    if (e.key == "ArrowLeft") { // اگر کلید فلش چپ فشار بدیم //

        e.preventDefault() // نمی‌ذاریم رفتار پیش‌فرض کلید انجام بشه//

        moveLeft() // ماشین رو به سمت چپ  میبریم//
    }

    if (e.key == "ArrowRight") { // اگر کلید فلش راست فشار بدیم //

        e.preventDefault() 

        moveRight() // ماشین رو به سمت راست  میبریم//
    }

})



//////////////////////////////////// کنترل موبایل ///////////////////////////////

leftButton.addEventListener("click", () => { // وقتی روی دکمه چپ کلیک کردیم//

    moveLeft() // ماشین رو به سمت چپ  میبریم//

})


rightButton.addEventListener("click", () => { // وقتی روی دکمه راست کلیک کردیم//

    moveRight() // ماشین رو به سمت راست  میبریم//

})


///////////////////////////// ساخت ماشین دشمن /////////////////////////////////////


const createEnemyCar = () => { 

    if (gameStarted == false) { // اگه بازی هنوز شروع نشده باشه////
        return // تابع را متوقف می‌کنیم و ماشین نمی‌سازیم////
    }

    let enemy = document.createElement("div") 

    enemy.classList.add("enemy-car") 

    enemy.classList.add("z-20") 


//////////////////////////// انتخاب لاین ////////////////////////////////

let randomNumber = Math.floor(Math.random() * 4) 

let randomLane = 12.5 // موقعیت اولیه لاین ماشین رو 12.5 می‌ذاریم///

if (randomNumber == 0) { // اگه عدد تصادفی 0 شد///
    randomLane = 12.5 // ماشین در لاین اول باشه//
}

if (randomNumber == 1) { 
    randomLane = 37.5 
}

if (randomNumber == 2) { 
    randomLane = 62.5 
}

if (randomNumber == 3) { 
    randomLane = 87.5 
}


////////////////////////// نزاشتن روی هم افتادن ماشین‌ها /////////////////////////////

const enemies = document.querySelectorAll(".enemy-car") // ماشین‌های قبلی رو می‌گیریم///

let laneIsBusy = true // می‌گیم فعلاً لاین پره///

while (laneIsBusy) { 

    laneIsBusy = false // فعلاً می‌گیم لاین آزاده//

    randomNumber = Math.floor(Math.random() * 4) 

    if (randomNumber == 0) { // اگر عدد 0 //
        randomLane = 12.5 // لاین اول رو انتخاب می‌کنیم//
    }

    if (randomNumber == 1) { 
        randomLane = 37.5 
    }

    if (randomNumber == 2) { 
        randomLane = 62.5 
    }

    if (randomNumber == 3) { 
        randomLane = 87.5 
    }

    enemies.forEach((oldCar) => { // ماشین‌های قبلی رو دونه دونه بررسی می‌کنیم//

        let oldLeft = parseFloat(oldCar.dataset.lane) 

        let oldTop = parseInt(oldCar.style.top) // فاصله ماشین قبلی از بالا رو می‌گیریم///

        if (oldLeft == randomLane && oldTop < 220) {

            laneIsBusy = true // می‌گیم این لاین پره//

        }

    })

}


///////////////////////////////////// ذخیره لاین /////////////////////////////////////

enemy.dataset.lane = randomLane 


////////////////////////////////// گذاشتن ماشین وسط لاین //////////////////////////////////////

enemy.style.left = randomLane + "%" // ماشین رو توی لاینی که می‌خوایم می‌ذاریم//

enemy.style.transform = "translateX(-50%)" // ماشین رو نصف عرض خودش به سمت چپ می‌بریم تا وسط لاین باشه///

enemy.style.top = "-140px" 


///////////////////////////////////// رنگ ماشین ///////////////////////////////////////

let randomColor = Math.floor(Math.random() * 5) // یک عدد تصادفی از 0 تا 4 درست میکنیم///

let carColor = "bg-red-500" // فعلاً رنگ ماشین رو قرمز می‌ذاریم////

if (randomColor == 0) { // اگه عدد تصادفی 0 شد//
    carColor = "bg-red-500" // رنگ ماشین قرمز میشه///
}

if (randomColor == 1) {
    carColor = "bg-yellow-400" 
}

if (randomColor == 2) { 
    carColor = "bg-green-500" 
}

if (randomColor == 3) { 
    carColor = "bg-purple-500"
}

if (randomColor == 4) { 
    carColor = "bg-orange-500" 
}


/////////////////////////// شکل ماشین ////////////////////////////////////

// بدنه ماشین رو درست می‌کنیم و رنگ و چراغ راست و چپ و شیشه بالا و پایین رو درست می‌کنیم/////

enemy.innerHTML = `

    <div class="car-body ${carColor} shadow-xl">

        <div class="car-window"></div>

        <div class="car-window-bottom"></div>

        <div class="car-light-left"></div>

        <div class="car-light-right"></div>

    </div>

`


///////////////////////////// اضافه کردن ماشین /////////////////////////////

carsArea.appendChild(enemy) // ماشین رو به قسمت ماشین‌های بازی اضافه می‌کنیم//

carCounter++ 

} 



////////////////////////////////// حرکت ماشین‌ها ////////////////////////////////

function gameLoop() { 

    if (gameStarted == false) { // اگه بازی شروع نشده باشه//
        return 
    }

    if (gameover == true || gamewin == true) { // اگه بازی باخته یا برده شده باشه///
        return 
    }


////////////////////////////////// گرفتن ماشین‌های دشمن ///////////////////////////////

const enemies = document.querySelectorAll(".enemy-car") 


////////////////////////////// حرکت ماشین‌ها //////////////////////////////

enemies.forEach(function (enemy) { // ماشین‌های دشمن رو دونه دونه چک می‌کنیم///

    let top = parseInt(getComputedStyle(enemy).top) // فاصله ماشین از بالای صفحه رو می‌گیریم///

    top += speed 

    enemy.style.top = top + "px" 


    //////////////////////// بررسی تصادف ///////////////////////

    checkCollision(enemy) 


    ///////////////////////////// خروج ماشین از صفحه ////////////////////////////////

    if (top > carsArea.offsetHeight + 150) {

        enemy.remove() // ماشین رو از صفحه حذف می‌کنیم///


        ////////////////////////// زیاد کردن امتیاز //////////////////////////

        scorenum += 5 // پنج امتیاز به امتیاز اضافه می‌کنیم///

        score.textContent = String(scorenum).padStart(3, "0") // امتیاز جدید رو نشون میدیم ///


        ///////////////////////// بررسی تموم شدن ماشین‌های این سری //////////////////////////

        const remainingCars = document.querySelectorAll(".enemy-car").length 

        if (remainingCars == 0) { // اگه دیگه ماشینی باقی نمونده باشه///


            /////////////////////// انتخاب تصادفی تعداد ماشین‌های سری بعد ////////////////////////

            let randomCarCount = Math.floor(Math.random() * 4) + 1 


            ///////////////////////////// درست کردن ماشین‌های سری بعد /////////////////////////////

            for (let i = 0; i < randomCarCount; i++) { 

                createEnemyCar() // ماشین دشمن جدید می‌سازیم//

            }

        }

    }

})


///////////////////////////// زیاد کردن سختی /////////////////////////////////

if (scorenum >= 50 && gameLevel == 1) { // اگه امتیاز به 50 رسید و مرحله اول باشه//

    gameLevel = 2 // مرحله رو به 2 تغییر می‌دیم//

    level.textContent = "۲" // عدد مرحله رو نمایش می‌دیم//

    speed = 5 // سرعت ماشین‌ها رو بیشتر می‌کنیم//

}


if (scorenum >= 100 && gameLevel == 2) { // اگه امتیاز به 100 رسید و مرحله دوم باشه//

    gameLevel = 3 // مرحله رو به 3 تغییر می‌دیم///

    level.textContent = "۳" // عدد مرحله رو نمایش می‌دیم//

    speed = 6 // سرعت ماشین‌ها رو بیشتر می‌کنیم///

}


if (scorenum >= 150 && gameLevel == 3) { 

    gameLevel = 4 

    level.textContent = "۴" 

    speed = 7 

}


if (scorenum >= 200 && gameLevel == 4) { 

    gameLevel = 5 

    level.textContent = "۵" 

    speed = 8 

}


///////////////////////////////////// نبرد //////////////////////////////////

if (scorenum >= 250) { // اگه امتیاز به 250 رسید//

    winGame() // صفحه برد رو نمایش می‌دیم//

    return // تابع رو استاپ می‌کنیم//

}


///////////////////////////// اجرای دوباره ///////////////////////////

setTimeout(gameLoop, 20) 

}



//////////////////////////////// بررسی تصادف ////////////////////////////////////////

function checkCollision(enemy) { 

    if (hit == true) { // اگه قبلاً ضربه خورده باشیم//
        return // تابع رو استاپ می‌کنیم//
    }


    const playerRect = player.getBoundingClientRect() // اندازه و موقعیت ماشین خودمون رو می‌گیریم//

    const enemyRect = enemy.getBoundingClientRect() // اندازه و موقعیت ماشین دشمن رو هم می‌گیریم//


/////////////////////////////////// تشخیص برخورد /////////////////////////////////////
// اگه دوتا ماشینتصادف کنن//
    if (playerRect.left < enemyRect.right && playerRect.right > enemyRect.left && playerRect.top < enemyRect.bottom && playerRect.bottom > enemyRect.top) { 

        enemy.remove() // ماشین دشمن رو حذف می‌کنیم//

        loseLife() // یه جون  کم می‌کنیم//

    }

}



////////////////////////////// کم شدن جونمون /////////////////////////////

function loseLife() { 

    hit = true // می‌گیم ماشین ضربه خورده///

    livenum-- //یه جون کم میکنیم //


    if (livenum == 2) { // اگه دو جان باقی مونده باشه//

        heart3.textContent = "🖤" // قلب سوم رو سیاه می‌کنیم//

    }


    if (livenum == 1) { 

        heart2.textContent = "🖤" 

    }


    if (livenum == 0) { // اگه دیگه جانی باقی نمونده باشه//

        heart1.textContent = "🖤" // قلب اول رو سیاه می‌کنیم//

    }


/////////////////////////////// دیدن آسیب /////////////////////////////////

    player.classList.add("hurt") // دیدن آسیب رو به ماشین اضافه می‌کنیم//


    setTimeout(function () { 

        player.classList.remove("hurt") // دیدن آسیب رو از ماشین حذف می‌کنیم//

        hit = false // دوباره اجازه تصادف رو می‌دیم//

    }, 800)


/////////////////////////////// تمام شدن جونمون /////////////////////////////

    if (livenum <= 0) { //اگه جون به صفر یا کمتر رسید //

        gameOverScreen() // صفحه باخت رو نشون می‌دیم//

    }

}



//////////////////////////////// صفحه باخت ////////////////////////////////

function gameOverScreen() { // تابع صفحه باخت رو درست میکنیم //

    gameStarted = false 

    gameover = true 

    finalScore.textContent = scorenum 

    gameOver.classList.remove("hidden") 

    gameOver.classList.add("flex") 

}



//////////////////////////////////// صفحه برد ///////////////////////////////////

function winGame() { // تابع صفحه برد رو درست میکنیم//

    gameStarted = false // بازی رو استاپ می‌کنیم//

    gamewin = true // می‌گیم بازی  برنده شد//

    winScore.textContent = scorenum // امتیاز نهایی رو  نشون میدیم//

    gameWin.classList.remove("hidden")

    gameWin.classList.add("flex") 

}



//////////////////////////////// شروع دوباره بعد از باخت ///////////////////////////

restartGame.addEventListener("click", function () { 

    location.reload() 

})



//////////////////////////////// شروع دوباره بعد از برد /////////////////////////////

restartWin.addEventListener("click", function () { 

    location.reload() 

})

