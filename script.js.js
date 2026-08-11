/*----------SURPRISE BUTTON----------*/
const surpriseBtn= document .getElementById("surpriseBtn");

surpriseBtn.addEventListener("click", function () {

    createConfetti();

    alert (
        "Happy Birthday, My Love!♥️🎂\n\n"+
        "Today is your special day, and I hope you know just how much you mean to me."
    );

});


const loveBtn = document .getElementById("loveBtn");


const finalmessage = document .getElementById("finalmessage");


loveBtn .addEventListener ("click", function( ){

finalmessage.classList.remove("hidden"); 
         loveBtn.style.display = "none";

         createConfetti( );
});

function createConfetti( ) {
    const symbols = [
        "❤️",
        "✨",
        "💖",
        "🎂",
        "💗",
        "🎉",
        "💞",
    ];

    for ( let i = 0; i <60; i++) {

        const confetti = document.createElement("div");
        

        confetti.innerHTML =  symbols[Math.floor(Math.random( )*

        symbols.length)];

        confetti.style.position = "fixed";

        confetti.style.left= Math.random( )* 100 + "vw"
        

        confetti.style.top = "-30px";

        confetti.style.fontSize = Math.random( ) * 20 + 15 + "px";
        

        confetti.style.pointerEvents = "none";

        document.body.appendChild(confetti);

        const animation = confetti.animate(

            [
                {
                    transform: "translateY(0) rotate(0deg", opacity:1
                },
                {
                    transform:'translateY(110vh) rotate(${Math.random() * 720}deg)', opacity:0
                }
            ],
            {
                duration: Math.random( ) * 2000 + 2000, easing: "ease-out"
            }
        );
        animation.onfinish= function ( ) {
            confetti.remove( );
        };
    }
}

document.addEventListener("click", function (event) {
     const heart = document.createElement ("span");

     heart.innerHTML = "❤️";
     heart.style.position = "fixed";

     heart.style.left = event.clientX + "p";
     heart.style.top = event.clientY + "px";

     heart.style.zIndex = "9999";

     document.body.appendChild(heart);
     heart.animate(
        [
            {
                transform:"translateY(-100px) scale(1.5)", opacity: 0
            }
        ],
        {
            duration:1000, easing: "ease-out"
        }
     ). onfinish = function ( ) {
        heart.remove ( );
     };
});
