/* sleep */
function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}
/*  sleep(ms).then(() => { function(); });  */

/* dismissAlert() */
function dismissAlert(alert) {
    alert.style.opacity = "0";
    sleep(150).then(() => {
        alert.style.display = "none";
    });
}

/* header fixed */
window.onscroll = function() {scrollHeader();};

function scrollHeader() {
    if (document.body.scrollTop > 62 || document.documentElement.scrollTop > 62) {
        document.getElementById("header").style.position = "fixed";
        document.getElementById("header").style.top = "0";
        document.getElementById("gap").style.marginBottom = "50px";
    } else {
        document.getElementById("header").style.position = "static";
        document.getElementById("header").style.top = "auto";
        document.getElementById("gap").style.marginBottom = "0";
    }
}
window.onload = function() {
    sleep(200).then(() => { 
    document.getElementById("loader").style.display = "none";
    document.getElementById("cover").style.display = "none";
    });
}

function expandAbout(varThis) {
    if (varThis.getElementsByClassName("about-text")[0].style.display == "block") {
        varThis.getElementsByClassName("about-text")[0].style.display = "none";
        varThis.getElementsByClassName("about-text")[0].style.height = "0";
        document.getElementById("aboutUs").style.height = "calc(100vh - 62px - 50px - 29px)";
        document.getElementById("aboutDetails").style.marginBottom = "20px";
        document.getElementById("aboutTitle").style.marginTop = "20px";
        varThis.getElementsByClassName("p1")[0].setAttribute("d", "M24 24H0V0h24v24z");
        varThis.getElementsByClassName("p2")[0].setAttribute("d", "M16.59 8.59L12 13.17 7.41 8.59 6 10l6 6 6-6-1.41-1.41z");
    } else {
        document.getElementById("aboutUs").style.height = "calc(100vh - 62px - 50px - 29px + 300px)";
        document.getElementById("aboutDetails").style.marginBottom = "180px";
        document.getElementById("aboutTitle").style.marginTop = "250px";
        varThis.getElementsByClassName("about-text")[0].style.display = "block";
        varThis.getElementsByClassName("about-text")[0].style.height = "auto";
        varThis.getElementsByClassName("p1")[0].setAttribute("d", "M0 0h24v24H0V0z");
        varThis.getElementsByClassName("p2")[0].setAttribute("d", "M12 8l-6 6 1.41 1.41L12 10.83l4.59 4.58L18 14l-6-6z");
        for (var i = 0; i < 4; i++) {
            if (document.getElementsByClassName("about-text")[i] !== varThis.getElementsByClassName("about-text")[0]) { 
                document.getElementsByClassName("about-text")[i].style.display = "none";
                document.getElementsByClassName("about-text")[i].style.height = "0";
            }
        }
    }
}