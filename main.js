
// btn.addEventListener('sumbit', (e)=>{
//  e.preventDefault();
//     let user = ['Sabrina Stuardessa', 'Shaxnoza', 'Laziza', 'Zarnigor', 'Zebuzar', 'Sevinch', 'Alijon', 'Jurabek', 'Baxram', 'Foziljon', 'Sanjar',' Barchinoy',]
// let son = Math.floor(Math.random() * user.length + 1)
// })






// if(son == 1){
//     (`Bugungi golib ${user[0]}`);
    
// }

// else if(son == 2){
//     (`Bugungi golib ${user[1]}`);

// }



// else if(son == 3){
//             (`Bugungi golib ${user[2]}`);

// }



// else if(son == 4){
//         (`Bugungi golib ${user[3]}`);

// }



// else if(son == 5){
//         (`Bugungi golib ${user[4]}`);

// }



// else if(son == 6){
//         (`Bugungi golib ${user[5]}`);

// }



// else if(son == 7){
//         (`Bugungi golib ${user[6]}`);

// }



// else if(son == 8){
//         (`Bugungi golib ${user[7]}`);

// }


// else if(son == 9){
//         (`Bugungi golib ${user[8]}`);

// }



// else if(son == 10){
//         (`Bugungi golib ${user[9]}`);

// }



// else if(son == 11){
//         (`Bugungi golib ${user[10]}`);

// }



// else if(son == 12){
//         (`Bugungi golib ${user[11]}`);

// }






// else if(son== 8){
//         (`Bugungi golib ${user[7]}`);

// }

// else{
//         ('Golib Aniqlanmadi');
    
// }
// text.textContent = `bugungi golib ${user[son - 1]}`


// 1. Elementlarni ulab olamiz
const textDisplay = document.getElementById('text'); 
const startBtn = document.getElementById('start');
const stopBtn = document.getElementById('stop');
const randomBox = document.getElementById('random-box-container'); 
const guruh1 = document.getElementById('c');
const guruh2 = document.getElementById('v');

// Ismlar ro'yxati
let ismlarIds = ['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p', 'a', 's', 'd', 'f'];
let interval;
let joriyIsm = "";
let joriyId = "";

// 2. START - Aylantirish
startBtn.addEventListener('click', function(e) {
    e.preventDefault();
    
    if (ismlarIds.length === 0) {
        alert("Hamma ismlar guruhlarga ajratib bo'lindi!");
        return;
    }

    clearInterval(interval);
    randomBox.innerHTML = '<button class="z" style="margin-top: 60px;">Random</button>';

    interval = setInterval(() => {
        let randomIndex = Math.floor(Math.random() * ismlarIds.length);
        joriyId = ismlarIds[randomIndex];
        
        let el = document.getElementById(joriyId);
        if (el) {
            joriyIsm = el.textContent.split('. ')[1] || el.textContent;
            textDisplay.textContent = joriyIsm;
        }
    }, 70);
});

// 3. STOP - Guruhni aniqlash
stopBtn.addEventListener('click', function(e) {
    e.preventDefault();
    if (!joriyIsm) return;
    
    clearInterval(interval);

    // Ismni massivdan o'chirish (qayta chiqmasligi uchun)
    const index = ismlarIds.indexOf(joriyId);
    if (index > -1) {
        ismlarIds.splice(index, 1);
    }

    // Ro'yxatda o'chirish (vizual)
    const tanlanganElement = document.getElementById(joriyId);
    if (tanlanganElement) {
        tanlanganElement.style.opacity = "0.2";
        tanlanganElement.style.textDecoration = "line-through";
    }

    let aylanishSoni = 0;
    let oxirgiRaqam = "1";

    let guruhTimer = setInterval(() => {
        oxirgiRaqam = Math.random() > 0.5 ? "1" : "2";
        randomBox.innerHTML = `<h1 style="color: white; font-size: 60px; text-align: center; margin-top: 35px;">${oxirgiRaqam}</h1>`;
        aylanishSoni++;

        if (aylanishSoni > 12) {
            clearInterval(guruhTimer);
            
            // --- 7 KISHILIK CHEKLOV TEKSHIRUVI ---
            let g1Soni = guruh1.querySelectorAll('.ism-item').length;
            let g2Soni = guruh2.querySelectorAll('.ism-item').length;

            let finalGuruh;
            if (oxirgiRaqam === "1") {
                // Agar 1-guruhda 7 ta bo'lsa, 2-guruhga yo'naltirish
                finalGuruh = (g1Soni < 7) ? "1" : "2";
            } else {
                // Agar 2-guruhda 7 ta bo'lsa, 1-guruhga yo'naltirish
                finalGuruh = (g2Soni < 7) ? "2" : "1";
            }

            // Agar ikkala guruh ham 7 tadan bo'lsa (jami 14 kishi), ogohlantirish
            if (g1Soni >= 7 && g2Soni >= 7) {
                alert("Ikkala guruh ham to'ldi!");
                return;
            }

            // Qaysi guruh tanlanganini ekranda yangilab qo'yamiz
            randomBox.innerHTML = `<h1 style="color: #00ff00; font-size: 60px; text-align: center; margin-top: 35px;">${finalGuruh}</h1>`;

            setTimeout(() => {
                guruhgaTashlash(finalGuruh);
            }, 500);
        }
    }, 100);
});

// 4. Guruhga tushirish funksiyasi
function guruhgaTashlash(guruhRaqami) {
    const item = document.createElement('div');
    item.className = "ism-item"; // Soni sanash uchun klass berdik
    item.style.cssText = "background: rgba(255,255,255,0.1); margin: 8px 15px; padding: 10px; border-radius: 8px; text-align: center; color: white; font-size: 18px;";
    item.textContent = joriyIsm;

    if (guruhRaqami === "1") {
        guruh1.appendChild(item);
    } else {
        guruh2.appendChild(item);
    }

    textDisplay.textContent = "";
    joriyIsm = "";
    
    setTimeout(() => {
        randomBox.innerHTML = '<button class="z" style="margin-top: 60px;">Random</button>';
    }, 1500);
}