  
const reload = setInterval(myTimer, 5000);

function myTimer() {
     console.log("reloaded");
   
}


Pace.on('done', function() {

    console.log("Loaded");
    tl03.restart();
     clearInterval(reload);
});



(tl02 = gsap.timeline({ paused: !0, repeat: 0, repeatDelay: 1 })).to("#tvstatic_full",{pointerEvents: "all", duration: 0 }),
  tl02.to("#tvstatic_full", { display: "block", duration: 0 }),
    tl02.to("#tvstatic_full", { opacity: 1, duration: .5 }),
    tl02.to("#tvstatic_full", { opacity: 1, duration: 2 }),
tl02.to("#tvstatic_full", { pointerEvents: "none", duration: 0 }),
    tl02.to("#tvstatic_full", { opacity: 0, duration: .5 });




(tl03 = gsap.timeline({ paused: true, repeat: 0, repeatDelay: 1 })).to("#tvstatic_full", { pointerEvents: "all", duration: 0 }),
tl03.to("#tvstatic_full", { opacity: 1, duration: .5 }),
    tl03.to("#tvstatic_full", { opacity: 0, duration: .5 }),
 tl03.to("#tvstatic_full", { display: "none", duration: 0 }),
tl03.to("#tvstatic_full", { pointerEvents: "none", duration: 0 });




function sideScroll_left(e, t) {
    $(e).animate({ scrollLeft: "+=" + t }, 2e3);
}
function sideScroll_right(e, t) {
    $(e).animate( { scrollLeft: "-=" + t }, 2e3);
}



function myFunction() {
    tl02.restart();
   setTimeout(function () {
    window.open("index.html", "_self");
}, 1000);

};


    
  



const sliders = document.querySelectorAll(".items");
let isDown = !1,
    startX,
    scrollLeft;
sliders.forEach((e) => {
    e.addEventListener("mousedown", (t) => {
        (isDown = !0), e.classList.add("active"), (startX = t.pageX - e.offsetLeft), (scrollLeft = e.scrollLeft);
    }),
        e.addEventListener("mouseleave", () => {
            (isDown = !1), e.classList.remove("active");
        }),
        e.addEventListener("mouseup", () => {
            (isDown = !1), e.classList.remove("active");
        }),
        e.addEventListener("mousemove", (t) => {
            if (!isDown) return;
            t.preventDefault();
            let l = (t.pageX - e.offsetLeft - startX) * 3;
            e.scrollLeft = scrollLeft - l;
            let s = e.querySelectorAll(".item");
            for (var o = 0; o < s.length; o++) s[o].classList.add("noclick");
        });
});












