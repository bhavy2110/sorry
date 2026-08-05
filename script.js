// =========================
// Loading Screen
// =========================


window.onload = function(){


    setTimeout(()=>{


        document.getElementById("loading").style.display="none";


        document.getElementById("welcome").style.display="flex";


    },3000);


}





// =========================
// Open My Heart Button
// =========================


document.getElementById("start").onclick=function(){


    // Heart animation

    let hearts = document.getElementById("heartExplosion");

    hearts.style.display="block";


    hearts.classList.add("open");



    setTimeout(()=>{


        hearts.style.display="none";


        document.getElementById("music").play();


        document.getElementById("welcome").style.display="none";


        document.getElementById("intro").style.display="flex";


        startTyping();


    },1500);



}







// =========================
// Intro Typing Message
// =========================


let message = `

Thankuuuuuuu bachha aa open karva ❤️

Tane lagtu hase web site he khali but aa dil he maru yrr baka

Aa tane impress karva nai banai baka


AA etle banai he km ke maru dil kaik keva mage...


Je kadach words ma na kai haku...

`;



let index = 0;



function startTyping(){


    let box = document.getElementById("introText");


    function type(){


        if(index < message.length){


            box.innerHTML += message.charAt(index);


            index++;


            setTimeout(type,50);


        }

        else{


            document.getElementById("continue").classList.remove("hidden");


        }


    }


    type();


}







// =========================
// Continue Button
// =========================


// =========================
// Continue Button
// =========================


document.getElementById("continue").onclick=function(){


    // Hide intro screen

    document.getElementById("intro").style.display="none";



    // Show sorry screen

    document.getElementById("sorryScreen").style.display="flex";



    // Start sorry message

    startSorryTyping();


};

// =========================
// Sorry Typing Message
// =========================


let sorryMessage = `

Hemuuu... ❤️


Mane khabar che hu gussama tane vadhare boli gayo.


Mare evu karvu nathu joie.


Tane hurt kari ena mate mane kharekhar kharab lage che.


Tu mara mate khub special che.


Hu tane kyarey hurt karva nathi mangto.


Sorry bachha 🥺❤️


`;


let sorryIndex = 0;



function startSorryTyping(){


    let box = document.getElementById("sorryText");



    function type(){


        if(sorryIndex < sorryMessage.length){


            box.innerHTML += sorryMessage.charAt(sorryIndex);


            sorryIndex++;


            setTimeout(type,50);


        }


        else{


            document.getElementById("sorryContinue").classList.remove("hide");


        }


    }


    type();


}