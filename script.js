
const [entry] = performance.getEntriesByType("navigation");

// Show it in a nice table in the developer console
console.table(entry.toJSON());

if (entry["type"] === "back_forward")
    location.reload();






const reload = setInterval(myTimer, 5000);

function myTimer() {
     console.log("reloaded");
   
}


Pace.on('done', function() {

    console.log("Loaded");
    tl03.restart();
     clearInterval(reload);
});  


const row_01 = document.querySelector("#row_01");
const output01 = document.querySelector("#output01");
const button = document.querySelector("#button");
const button_alt = document.querySelector("#button_alt");


const row_wilson = document.querySelector("#row_wilson");
const button_wilson = document.querySelector("#button_wilson");
const button_alt_wilson = document.querySelector("#button_alt_wilson");


row_01.addEventListener("scroll", (event) => {

    
if (row_01.scrollLeft >= row_01.offsetWidth) {
button.classList.remove("on");
button.classList.add("off");
} else {
button.classList.add("on");
button.classList.add("off");
}
    

if (row_01.scrollLeft == 0) {

button_alt.classList.remove("on");
    button_alt.classList.add("off");
    
} else {
button_alt.classList.add("on");
    button_alt.classList.remove("off");

}
    
    


});





row_wilson.addEventListener("scroll", (event) => {

    
if (row_wilson.scrollLeft >= row_wilson.offsetWidth) {
button_wilson.classList.remove("on");
button_wilson.classList.add("off");
} else {
button_wilson.classList.add("on");
button_wilson.classList.add("off");
}
    

if (row_wilson.scrollLeft == 0) {

button_alt_wilson.classList.remove("on");
    button_alt_wilson.classList.add("off");
    
} else {
button_alt_wilson.classList.add("on");
    button_alt_wilson.classList.remove("off");

}
    
    


});








function sideScroll_left(e, t) {
    $(e).animate({ scrollLeft: "+=" + t }, 1e3);
}
function sideScroll_right(e, t) {
    $(e).animate({ scrollLeft: "-=" + t }, 1e3);
}


 (button.onclick = function () {
        let t = option11.offsetWidth;
        console.log(t), sideScroll_left("#row_01", t );
    });
    (button_alt.onclick = function () {
        sideScroll_right("#row_01", option11.offsetWidth);
    });





 (button_wilson.onclick = function () {
        let t = option07.offsetWidth;
        console.log(t), sideScroll_left("#row_wilson", t );
    });
    (button_alt_wilson.onclick = function () {
        sideScroll_right("#row_wilson", option07.offsetWidth);
    });

   
 


var vid = document.getElementById("video");


    
    (tl01 = gsap.timeline({ paused: !0, repeat: 0, repeatDelay: 1 })).to("#tvstatic", { opacity: 1, duration: 0 }),
    tl01.to("#tvstatic", { opacity: 1, duration: 0.5 }),
    tl01.to("#tvstatic", { opacity: 0, duration: 1 });




var tl02 = gsap.timeline({ paused: !0, repeat: 0, repeatDelay: 1 });


function project01() {

        tl02.restart();
   setTimeout(function () {
    window.open('prj_04.html', '_self');
}, 1000);
}
function project02() {
             tl02.restart();
   setTimeout(function () {
    window.open('prj_06.html', '_self');
}, 1000);

}
function project03() {
    

        tl02.restart();
   setTimeout(function () {
    window.open('prj_03.html', '_self');
}, 1000);
}
function project04() {
        tl02.restart();
   setTimeout(function () {
    window.open('prj_07.html', '_self');
}, 1000);
}
function project05() {
  
        tl02.restart();
   setTimeout(function () {
    window.open('prj_08.html', '_self');
}, 1000);

}
function project06() {
    tl02.restart();
        tl02.restart();
   setTimeout(function () {
    window.open('contact.html', '_self');
}, 1000);
    
}
function project07() {
    tl02.restart();
        tl02.restart();
   setTimeout(function () {
    window.open('prj_09.html', '_self');
}, 1000);

}
function project08() {
     tl02.restart();
        tl02.restart();
   setTimeout(function () {
    window.open('medialink_ces.html', '_self');
}, 1000);

}


function project09() {
            tl02.restart();
   setTimeout(function () {
    window.open('prj_05.html', '_self');
}, 1000);
}
function project10() {
    tl02.restart();
   setTimeout(function () {
    window.open('prj_02.html', '_self');
}, 1000);
 
}
function project11() {
    tl02.restart();
   setTimeout(function () {
    window.open('prj_01.html', '_self');
}, 1000);

}





function project12() {
             tl02.restart();
   setTimeout(function () {
    window.open('nike_mlb_retail_activation.html', '_self');
}, 1000);

}
function project13() {
    

        tl02.restart();
   setTimeout(function () {
    window.open('apla.html', '_self');
}, 1000);
}
function project14() {
        tl02.restart();
   setTimeout(function () {
    window.open('nike50.html', '_self');
}, 1000);
}
function project15() {
  
        tl02.restart();
   setTimeout(function () {
    window.open('nike_air_force_1.html', '_self');
}, 1000);

}
function project16() {
    tl02.restart();
        tl02.restart();
   setTimeout(function () {
    window.open('lightroom_office.html', '_self');
}, 1000);
    
}
function project17() {
    tl02.restart();
        tl02.restart();
   setTimeout(function () {
    window.open('wilson_sprinter_van.html', '_self');
}, 1000);

}
function project18() {
     tl02.restart();
        tl02.restart();
   setTimeout(function () {
    window.open('wilson_mall_of_america.html', '_self');
}, 1000);

}


function project19() {
            tl02.restart();
   setTimeout(function () {
    window.open('wilson_concept_store.html', '_self');
}, 1000);
}
function project20() {
    tl02.restart();
   setTimeout(function () {
    window.open('arc_flat.html', '_self');
}, 1000);
 
}
function project21() {
    tl02.restart();
   setTimeout(function () {
    window.open('arc_jil.html', '_self');
}, 1000);

}
function project22() {
    tl02.restart();
   setTimeout(function () {
    window.open('arc_community.html', '_self');
}, 1000);

}



function hover01() {
    tl01.restart(), (document.getElementById("project01").style.display = "flex");
    (document.getElementById("default").style.display = "none");
}
function leave01() {
    tl01.restart(), (document.getElementById("project01").style.display = "none");
    (document.getElementById("default").style.display = "block");
}
function hover02() {
    tl01.restart(), (document.getElementById("project02").style.display = "flex");
     (document.getElementById("default").style.display = "none");
}
function leave02() {
    tl01.restart(), (document.getElementById("project02").style.display = "none");
    (document.getElementById("default").style.display = "block");
}
function hover03() {
    tl01.restart(), (document.getElementById("project03").style.display = "flex");
     (document.getElementById("default").style.display = "none");
}
function leave03() {
    tl01.restart(), (document.getElementById("project03").style.display = "none");
    (document.getElementById("default").style.display = "block");
}
function hover04() {
    tl01.restart(), (document.getElementById("project04").style.display = "flex");
     (document.getElementById("default").style.display = "none");
}
function leave04() {
    tl01.restart(), (document.getElementById("project04").style.display = "none");
    (document.getElementById("default").style.display = "block");
}
function hover05() {
    tl01.restart(), (document.getElementById("project05").style.display = "flex");
     (document.getElementById("default").style.display = "none");
}
function leave05() {
    tl01.restart(), (document.getElementById("project05").style.display = "none");
    (document.getElementById("default").style.display = "block");
}
function hover06() {
    tl01.restart(), (document.getElementById("project06").style.display = "flex");
     (document.getElementById("default").style.display = "none");
}
function leave06() {
    tl01.restart(), (document.getElementById("project06").style.display = "none");
    (document.getElementById("default").style.display = "block");
}
function hover07() {
    tl01.restart(), (document.getElementById("project07").style.display = "flex");
     (document.getElementById("default").style.display = "none");
}
function leave07() {
    tl01.restart(), (document.getElementById("project07").style.display = "none");
    (document.getElementById("default").style.display = "block");
}
function hover08() {
    tl01.restart(), (document.getElementById("project08").style.display = "flex");
     (document.getElementById("default").style.display = "none");
}
function leave08() {
    tl01.restart(), (document.getElementById("project08").style.display = "none");
    (document.getElementById("default").style.display = "block");
}
function hover09() {
    tl01.restart(), (document.getElementById("project09").style.display = "flex");
     (document.getElementById("default").style.display = "none");
}
function leave09() {
    tl01.restart(), (document.getElementById("project09").style.display = "none");
    (document.getElementById("default").style.display = "block");
}
function hover10() {
    tl01.restart(), (document.getElementById("project10").style.display = "flex");
     (document.getElementById("default").style.display = "none");
}
function leave10() {
    tl01.restart(), (document.getElementById("project10").style.display = "none");
    (document.getElementById("default").style.display = "block");
}
function hover11() {
    tl01.restart(), (document.getElementById("project11").style.display = "flex");
     (document.getElementById("default").style.display = "none");
}
function leave11() {
    tl01.restart(), (document.getElementById("project11").style.display = "none");
    (document.getElementById("default").style.display = "block");
}



function hover12() {
    tl01.restart(), (document.getElementById("project12").style.display = "flex");
     (document.getElementById("default").style.display = "none");
}
function leave12() {
    tl01.restart(), (document.getElementById("project12").style.display = "none");
    (document.getElementById("default").style.display = "block");
}
function hover13() {
    tl01.restart(), (document.getElementById("project13").style.display = "flex");
     (document.getElementById("default").style.display = "none");
}
function leave13() {
    tl01.restart(), (document.getElementById("project13").style.display = "none");
    (document.getElementById("default").style.display = "block");
}
function hover14() {
    tl01.restart(), (document.getElementById("project14").style.display = "flex");
     (document.getElementById("default").style.display = "none");
}
function leave14() {
    tl01.restart(), (document.getElementById("project14").style.display = "none");
    (document.getElementById("default").style.display = "block");
}
function hover15() {
    tl01.restart(), (document.getElementById("project15").style.display = "flex");
     (document.getElementById("default").style.display = "none");
}
function leave15() {
    tl01.restart(), (document.getElementById("project15").style.display = "none");
    (document.getElementById("default").style.display = "block");
}
function hover16() {
    tl01.restart(), (document.getElementById("project16").style.display = "flex");
     (document.getElementById("default").style.display = "none");
}
function leave16() {
    tl01.restart(), (document.getElementById("project16").style.display = "none");
    (document.getElementById("default").style.display = "block");
}
function hover17() {
    tl01.restart(), (document.getElementById("project17").style.display = "flex");
     (document.getElementById("default").style.display = "none");
}
function leave17() {
    tl01.restart(), (document.getElementById("project17").style.display = "none");
    (document.getElementById("default").style.display = "block");
}
function hover18() {
    tl01.restart(), (document.getElementById("project18").style.display = "flex");
     (document.getElementById("default").style.display = "none");
}
function leave18() {
    tl01.restart(), (document.getElementById("project18").style.display = "none");
    (document.getElementById("default").style.display = "block");
}
function hover19() {
    tl01.restart(), (document.getElementById("project19").style.display = "flex");
     (document.getElementById("default").style.display = "none");
}
function leave19() {
    tl01.restart(), (document.getElementById("project19").style.display = "none");
    (document.getElementById("default").style.display = "block");
}
function hover20() {
    tl01.restart(), (document.getElementById("project20").style.display = "flex");
     (document.getElementById("default").style.display = "none");
}
function leave20() {
    tl01.restart(), (document.getElementById("project20").style.display = "none");
    (document.getElementById("default").style.display = "block");
}
function hover21() {
    tl01.restart(), (document.getElementById("project21").style.display = "flex");
     (document.getElementById("default").style.display = "none");
}
function leave21() {
    tl01.restart(), (document.getElementById("project21").style.display = "none");
    (document.getElementById("default").style.display = "block");
}
function hover22() {
    tl01.restart(), (document.getElementById("project22").style.display = "flex");
     (document.getElementById("default").style.display = "none");
}
function leave22() {
    tl01.restart(), (document.getElementById("project22").style.display = "none");
    (document.getElementById("default").style.display = "block");
}
option01.addEventListener("click", project01),
    option02.addEventListener("click", project02),
    option03.addEventListener("click", project03),
    option04.addEventListener("click", project04),
    option05.addEventListener("click", project05),
    option06.addEventListener("click", project06),
    option07.addEventListener("click", project07),
    option08.addEventListener("click", project08),
    option09.addEventListener("click", project09),
    option10.addEventListener("click", project10),
    option11.addEventListener("click", project11),
    option12.addEventListener("click", project12),
    option13.addEventListener("click", project13),
    option14.addEventListener("click", project14),
    option15.addEventListener("click", project15),
    option16.addEventListener("click", project16),
    option17.addEventListener("click", project17),
    option18.addEventListener("click", project18),
    option19.addEventListener("click", project19),
    option20.addEventListener("click", project20),
    option21.addEventListener("click", project21),
    option22.addEventListener("click", project22),
   
    mobile_01.addEventListener("click", project01),
    mobile_02.addEventListener("click", project02),
    mobile_03.addEventListener("click", project03),
    mobile_04.addEventListener("click", project04),
    mobile_05.addEventListener("click", project05),
 mobile_06.addEventListener("click", project06),
    mobile_07.addEventListener("click", project07),
    mobile_08.addEventListener("click", project08),
    mobile_09.addEventListener("click", project09),
    mobile_10.addEventListener("click", project10),
    mobile_11.addEventListener("click", project11),
    
      
    mobile_12.addEventListener("click", project12),
    mobile_13.addEventListener("click", project13),
    mobile_14.addEventListener("click", project14),
    mobile_15.addEventListener("click", project15),
 mobile_16.addEventListener("click", project16),
    mobile_17.addEventListener("click", project17),
    mobile_18.addEventListener("click", project18),
    mobile_19.addEventListener("click", project19),
    mobile_20.addEventListener("click", project20),
    mobile_21.addEventListener("click", project21),
      mobile_22.addEventListener("click", project22),

    option01.addEventListener("mouseover", hover01),
    option01.addEventListener("mouseout", leave01),
    option02.addEventListener("mouseover", hover02),
    option02.addEventListener("mouseout", leave02),
    option03.addEventListener("mouseover", hover03),
    option03.addEventListener("mouseout", leave03),
    option04.addEventListener("mouseover", hover04),
    option04.addEventListener("mouseout", leave04),
    option05.addEventListener("mouseover", hover05),
    option05.addEventListener("mouseout", leave05),
    option06.addEventListener("mouseover", hover06),
    option06.addEventListener("mouseout", leave06),
    option07.addEventListener("mouseover", hover07),
    option07.addEventListener("mouseout", leave07),
    option08.addEventListener("mouseover", hover08),
    option08.addEventListener("mouseout", leave08),
    option09.addEventListener("mouseover", hover09),
    option09.addEventListener("mouseout", leave09),
    option10.addEventListener("mouseover", hover10),
    option10.addEventListener("mouseout", leave10),
    option11.addEventListener("mouseover", hover11),
    option11.addEventListener("mouseout", leave11),
    
    

    option12.addEventListener("mouseover", hover12),
    option12.addEventListener("mouseout", leave12),
    option13.addEventListener("mouseover", hover13),
    option13.addEventListener("mouseout", leave13),
    option14.addEventListener("mouseover", hover14),
    option14.addEventListener("mouseout", leave14),
    option15.addEventListener("mouseover", hover15),
    option15.addEventListener("mouseout", leave15),
    option16.addEventListener("mouseover", hover16),
    option16.addEventListener("mouseout", leave16),
    option17.addEventListener("mouseover", hover17),
    option17.addEventListener("mouseout", leave17),
    option18.addEventListener("mouseover", hover18),
    option18.addEventListener("mouseout", leave18),
    option19.addEventListener("mouseover", hover19),
    option19.addEventListener("mouseout", leave19),
    option20.addEventListener("mouseover", hover20),
    option20.addEventListener("mouseout", leave20),
    option21.addEventListener("mouseover", hover21),
    option21.addEventListener("mouseout", leave21),
     option22.addEventListener("mouseover", hover22),
    option22.addEventListener("mouseout", leave22),
    
    
    
    
    (tl02 = gsap.timeline({ paused: !0, repeat: 0, repeatDelay: 1 })).to("#tvstatic_full",{pointerEvents: "all", duration: 0 }),
  tl02.to("#tvstatic_full", { visibility: "visible", duration: 0 }),
    tl02.to("#tvstatic_full", { opacity: 1, duration: .5 }),
    tl02.to("#tvstatic_full", { opacity: 1, duration: 2 }),
tl02.to("#tvstatic_full", { pointerEvents: "none", duration: 0 }),
    tl02.to("#tvstatic_full", { opacity: 0, duration: .5 });





(tl03 = gsap.timeline({ paused: true, repeat: 0, repeatDelay: 1 })).to("#tvstatic_full", { pointerEvents: "all", duration: 0 }),
tl03.to("#tvstatic_full", { opacity: 1, duration: .5 }),
    tl03.to("#tvstatic_full", { opacity: 0, duration: .5 }),
 tl03.to("#tvstatic_full", { visibility: "none", duration: 0 }),
tl03.to("#tvstatic_full", { pointerEvents: "none", duration: 0 });










