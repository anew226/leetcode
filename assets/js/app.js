// dropdowns
for (const dropdown of document.querySelectorAll(".select-wrapper")) {
    dropdown.addEventListener('click', function() {
        this.querySelector('.select').classList.toggle('open');
    })
}

window.addEventListener('click', function(e) {
    for (const select of document.querySelectorAll('.select')) {
        if (!select.contains(e.target)) {
            select.classList.remove('open');
        }
    }
});

// close dropdown when user clicks away
window.addEventListener('click', function(e) {
    const select = document.querySelector('.select')
    if (!select.contains(e.target)) {
        select.classList.remove('open');
    }
});


// Preventing iframes from automatically loading - Vanilla JS
// *Note: you can do this without JS now => simply add: loading="lazy" to iframe!
// "Lazy loading"
var video_wrapper = document.querySelectorAll('.youtube-video-place');
var playVideo = document.querySelectorAll('img[class="play-youtube-video"]');

// Check to see if youtube wrapper exists
if(video_wrapper.length) {

    //  If user clicks on the video wrapper load the video.
    playVideo.forEach(function(el, i) {
        el.addEventListener('click', function() {

        /* Dynamically inject the iframe on demand of the user.
        Pull the youtube url from the data attribute on the wrapper element. */

        video_wrapper[i].innerHTML = ('<div class="iframe-container"><iframe src="' + video_wrapper[i].dataset.ytUrl + '" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe></div>')

        });
    });
}

// Run alert for Array Iteration (o13)
function forEachAlert() {
    var colors = ["red", "orange", "yellow", "green"];

    colors.forEach(function() {
        alert("INSIDE THE FOREACH");
    });
} 
// Run alert for Array Iteration (o13) END
// ---------------------------------------

// Note: I wrapped the injected iframe with <div class="iframe-container"></div> to make injected iframe responsive on the page



// var articles = document.querySelectorAll("article"),
//     currentArticle = 0,
//     // articleID = ;
//     links = document.querySelectorAll("a");

// // Check to see if scrolling near bottom of page; load more articles
// window.addEventListener('scroll', () => {
//     if (window.scrollY + window.innerHeight >= document.body.offsetHeight - 1000) {
//         articles[currentArticle].setAttribute("style", "display:block");
//         currentArticle ++;
//     }
// });

// targets element with ID associated with link and sets its dispaly to block
let links = document.querySelectorAll("a");
for (let i = 0; i < links.length; i++) {
links[i].addEventListener("click", function() {
        // console.log("link clicked");
        document.querySelector(links[i].hash).setAttribute("style", "display:block");
    });
}

// for (let j = 0; j < liLinks.length; j++) {
//     liLinks[j].addEventListener("click", function() {
//         console.log("li link clicked");
//         console.log(document.querySelector(liLinks[j].hash));
//         document.querySelector(liLinks[j].hash).setAttribute("style", "display:block");
//     });
// }


// var lastScrollTop = 0;

// // element should be replaced with the actual target element on which you have applied scroll, use window in case of no target element.
// element.addEventListener("scroll", function(){ // or window.addEventListener("scroll"....
//    var st = window.pageYOffset || document.documentElement.scrollTop; // Credits: "https://github.com/qeremy/so/blob/master/so.dom.js#L426"
//    if (st > lastScrollTop){
//       // downscroll code
//    } else {
//       // upscroll code
//    }
//    lastScrollTop = st <= 0 ? 0 : st; // For Mobile or negative scrolling
// }, false);

// articles.forEach(function(el){
//     el.addEventListener("click", function() {
//         console.log(el);
//     });
// })

// for (let i = 0; i < articles.length; i++) {
//     console.log(articles[i]);
//     articles[i].addEventListener("click", function() {
//         console.log("link clicked");
//     });
// }
//


/*************************************************************/
//This is for Andrew's Character Code Converter (jQuery Events: Keypress)
//lines 36205 and 37611 approx.

// var input = document.querySelector("#CharInput");
// var code = document.querySelector("#JScode");
// var which = document.querySelector("#JSwhich");
// var key = document.querySelector("#JSkey");
// var html = document.querySelector("#HTMLwhich");
// var special = document.querySelector("#specialChar");
// var confirmHTMLCode = document.querySelector("#printHTMLCode");

// input.addEventListener("keyup", function(e) {
  // if (e.which === 44) {
      // e.preventDefault();
      // code.textContent = (e.code);
      // which.textContent = (e.which);
      // key.textContent = (e.key);
      // html.textContent = "Not Applicable";
      // input.value = (e.key);
      // special.textContent = "";
      // confirmHTMLCode.innerHTML = "Not Applicable"; 
  // }
// });
// 
// input.addEventListener("keydown", function(e, i) {
  // if (e.which >= 32 && e.which <= 126 && e.code.charAt(0) !== "F" && e.code.charAt(0) !== "A" && e.code.charAt(0) !== "P" && e.code !== "Delete" && e.code !== "End" && e.code !== "Home" && e.code !== "Insert" && e.code !== "Quote" && e.code !== "Equal" && e.code !== "Coma" && e.code !== "Minus" && e.code !== "Period" && e.code !== "Slash" && e.code !== "Colon" && e.code !== "Semicolon" && e.code !== "BracketLeft" && e.code !== "BracketRight" && e.code !== "Backslash" && e.code !== "Backquote") {
      // e.preventDefault();
      // code.textContent = (e.code);
      // which.textContent = (e.key.charCodeAt(i));
      // key.textContent = (e.key);
      // html.textContent = ("&#" + e.key.charCodeAt(i));
      // input.value = (e.key);
      // special.textContent = "";
      // confirmHTMLCode.innerHTML = ("&#" + e.key.charCodeAt(i)); 
  // } else if (e.key === "\"") {
      // e.preventDefault();
      // code.textContent = (e.code);
      // which.textContent = (e.which);
      // key.textContent = (e.key);
      // html.textContent = ("&#" + 34);
      // input.value = (e.key);
      // special.textContent = "Special Description: Double Quote";
      // confirmHTMLCode.innerHTML = ("&#" + 34); 
  // } else if (e.key === "\'") {
      // e.preventDefault();
      // code.textContent = (e.code);
      // which.textContent = (e.which);
      // key.textContent = (e.key);
      // html.textContent = ("&#" + 39);
      // input.value = (e.key);
      // special.textContent = "Special Description: Single Quote";
      // confirmHTMLCode.innerHTML = ("&#" + 39); 
  // } else if (e.key === "+") {
      // e.preventDefault();
      // code.textContent = (e.code);
      // which.textContent = (e.which);
      // key.textContent = (e.key);
      // html.textContent = ("&#" + 43);
      // input.value = (e.key);
      // special.textContent = "Special Description: Plus";
      // confirmHTMLCode.innerHTML = ("&#" + 43); 
  // } else if(e.key === ",") {
      // e.preventDefault();
      // code.textContent = (e.code);
      // which.textContent = (e.which);
      // key.textContent = (e.key);
      // html.textContent = ("&#" + 44);
      // input.value = (e.key);
      // special.textContent = "Special Description: Coma";
      // confirmHTMLCode.innerHTML = ("&#" + 44); 
  // } else if(e.key === "-") {
      // e.preventDefault();
      // code.textContent = (e.code);
      // which.textContent = (e.which);
      // key.textContent = (e.key);
      // html.textContent = ("&#" + 45);
      // input.value = (e.key);
      // special.textContent = "Special Description: Minus";
      // confirmHTMLCode.innerHTML = ("&#" + 45); 
  // } else if(e.key === ".") {
      // e.preventDefault();
      // code.textContent = (e.code);
      // which.textContent = (e.which);
      // key.textContent = (e.key);
      // html.textContent = ("&#" + 46);
      // input.value = (e.key);
      // special.textContent = "Special Description: Period";
      // confirmHTMLCode.innerHTML = ("&#" + 46); 
  // } else if (e.key === "/") {
      // e.preventDefault();
      // code.textContent = (e.code);
      // which.textContent = (e.which);
      // key.textContent = (e.key);
      // html.textContent = ("&#" + 47);
      // input.value = (e.key);
      // special.textContent = "Special Description: Slash";
      // confirmHTMLCode.innerHTML = ("&#" + 47); 
  // } else if(e.key === ":") {
      // e.preventDefault();
      // code.textContent = (e.code);
      // which.textContent = (e.which);
      // key.textContent = (e.key);
      // html.textContent = ("&#" + 58);
      // input.value = (e.key);
      // special.textContent = "Special Description: Colon";
      // confirmHTMLCode.innerHTML = ("&#" + 58); 
  // } else if(e.key === ";") {
      // e.preventDefault();
      // code.textContent = (e.code);
      // which.textContent = (e.which);
      // key.textContent = (e.key);
      // html.textContent = ("&#" + 59);
      // input.value = (e.key);
      // special.textContent = "Special Description: Semicolon";
      // confirmHTMLCode.innerHTML = ("&#" + 59); 
  // } else if (e.key === "<") {
      // e.preventDefault();
      // code.textContent = (e.code);
      // which.textContent = (e.which);
      // key.textContent = (e.key);
      // html.textContent = ("&#" + 60);
      // input.value = (e.key);
      // special.textContent = "Special Description: LessThan";
      // confirmHTMLCode.innerHTML = ("&#" + 60); 
  // } else if (e.key === "=") {
      // e.preventDefault();
      // code.textContent = (e.code);
      // which.textContent = (e.which);
      // key.textContent = (e.key);
      // html.textContent = ("&#" + 61);
      // input.value = (e.key); 
      // special.textContent = "Special Description: Equals Sign";
      // confirmHTMLCode.innerHTML = ("&#" + 61); 
  // } else if (e.key === ">") {
      // e.preventDefault();
      // code.textContent = (e.code);
      // which.textContent = (e.which);
      // key.textContent = (e.key);
      // html.textContent = ("&#" + 62);
      // input.value = (e.key);
      // special.textContent = "Special Description: GreaterThan";
      // confirmHTMLCode.innerHTML = ("&#" + 62); 
  // } else if (e.key === "?") {
      // e.preventDefault();
      // code.textContent = (e.code);
      // which.textContent = (e.which);
      // key.textContent = (e.key);
      // html.textContent = ("&#" + 63);
      // input.value = (e.key);
      // special.textContent = "Special Description: Question Mark";
      // confirmHTMLCode.innerHTML = ("&#" + 63); 
  // } else if (e.key === "[") {
      // e.preventDefault();
      // code.textContent = (e.code);
      // which.textContent = (e.which);
      // key.textContent = (e.key);
      // html.textContent = ("&#" + 91);
      // input.value = (e.key);
      // special.textContent = "Special Description: Left-hand Square Bracket";
      // confirmHTMLCode.innerHTML = ("&#" + 91); 
  // } else if (e.key === "\\") {
      // e.preventDefault();
      // code.textContent = (e.code);
      // which.textContent = (e.which);
      // key.textContent = (e.key);
      // html.textContent = ("&#" + 92);
      // input.value = (e.key);
      // special.textContent = "Special Description: Backslash";
      // confirmHTMLCode.innerHTML = ("&#" + 92);                
  // } else if (e.key === "]") {
      // e.preventDefault();
      // code.textContent = (e.code);
      // which.textContent = (e.which);
      // key.textContent = (e.key);
      // html.textContent = ("&#" + 93);
      // input.value = (e.key);
      // special.textContent = "Special Description: Right-hand Square Bracket";
      // confirmHTMLCode.innerHTML = ("&#" + 93); 
  // } else if (e.key === "_") {
      // e.preventDefault();
      // code.textContent = (e.code);
      // which.textContent = (e.which);
      // key.textContent = (e.key);
      // html.textContent = ("&#" + 95);
      // input.value = (e.key);
      // special.textContent = "Special Description: Underscore";
      // confirmHTMLCode.innerHTML = ("&#" + 95); 
  // } else if (e.key === "`") {
      // e.preventDefault();
      // code.textContent = (e.code);
      // which.textContent = (e.which);
      // key.textContent = (e.key);
      // html.textContent = ("&#" + 96);
      // input.value = (e.key);
      // special.textContent = "Special Description: Backquote / Back-tick / Accent / Grave";
      // confirmHTMLCode.innerHTML = ("&#" + 96); 
  // } else if (e.key === "{") {
      // e.preventDefault();
      // code.textContent = (e.code);
      // which.textContent = (e.which);
      // key.textContent = (e.key);
      // html.textContent = ("&#" + 123);
      // input.value = (e.key);
      // special.textContent = "Special Description: Left-hand Curly Bracket";
      // confirmHTMLCode.innerHTML = ("&#" + 123); 
  // } else if (e.key === "|") {
      // e.preventDefault();
      // code.textContent = (e.code);
      // which.textContent = (e.which);
      // key.textContent = (e.key);
      // html.textContent = ("&#" + 124);
      // input.value = (e.key);
      // special.textContent = "Special Description: Vertical Bar";  
      // confirmHTMLCode.innerHTML = ("&#" + 124);  
  // } else if (e.key === "}") {
      // e.preventDefault();
      // code.textContent = (e.code);
      // which.textContent = (e.which);
      // key.textContent = (e.key);
      // html.textContent = ("&#" + 125);
      // input.value = (e.key);
      // special.textContent = "Special Description: Right-hand Curly Bracket";
      // confirmHTMLCode.innerHTML = ("&#" + 125); 
  // } else if (e.key === "~") {
      // e.preventDefault();
      // code.textContent = (e.code);
      // which.textContent = (e.which);
      // key.textContent = (e.key);
      // html.textContent = ("&#" + 126);
      // input.value = (e.key);
      // special.textContent = "Special Description: Tilde";
      // confirmHTMLCode.innerHTML = ("&#" + 126); 
  // } else {
      // e.preventDefault();
      // code.textContent = (e.code);
      // which.textContent = (e.which);
      // key.textContent = (e.key);
      // html.textContent = "Not Applicable";
      // input.value = (e.key);
      // special.textContent = "";
      // confirmHTMLCode.innerHTML = "Not Applicable"; 
  // }
// 
  // //More Exceptions:
  // if (e.key === "!") {
      // special.textContent = "Special Description: Exclamation Mark";
  // }
  // if (e.key === "@") {
      // special.textContent = "Special Description: At Sign";
  // }
  // if (e.key === "#") {
      // special.textContent = "Special Description: Number Sign / Hash / Pound Sign";
  // }
  // if (e.key === "$") {
      // special.textContent = "Special Description: Dollar Sign";
  // }
  // if (e.key === "%") {
      // special.textContent = "Special Description: Percent / Modulo / Modulous";
  // }
  // if (e.key === "^") {
      // special.textContent = "Special Description: Caret / Circumflex";
  // }
  // if (e.key === "&") {
      // special.textContent = "Special Description: Ampersand";
  // }
  // if (e.key === "*") {
      // special.textContent = "Special Description: Asterisk";
  // }
  // if (e.key === "(") {
      // special.textContent = "Special Description: Left-hand Parenthesis";
  // }
  // if (e.key === ")") {
      // special.textContent = "Special Description: Right-hand Parenthesis";
  // }
  // if (e.key === "Enter") {
      // html.textContent = ("&#" + e.which);
      // confirmHTMLCode.innerHTML = ("&#" + e.which);
  // }
  // if (e.key === "Space") {
      // html.textContent = ("&#" + e.which);
      // confirmHTMLCode.innerHTML = ("&#" + e.which);
  // }
  // if (e.key === "Tab") {
      // html.textContent = ("&#" + e.which);
      // confirmHTMLCode.innerHTML = ("&#" + e.which);
  // }
// });

/*************************************************************/

// For Quizes for MyRegexNotes: highlights correct answer when button 'show answer' is clicked
var CorrectAnswerButton = document.querySelectorAll('.showAnswer');
var CorrectAnswer = document.querySelectorAll('.correct')

CorrectAnswerButton.forEach(function(el, i) {
    el.addEventListener('click', function() {
        CorrectAnswer[i].classList.toggle('highlight');
    });
});
