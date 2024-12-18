

/* header fixed */
window.onscroll = function() {scrollHeader();};

function scrollHeader() {
    if (document.body.scrollTop > 62 || document.documentElement.scrollTop > 62) {
        document.getElementById("header").style.position = "fixed";
        document.getElementById("header").style.top = "0";
        document.getElementById("header").style.left = "0";
        document.getElementById("gap").style.marginBottom = "50px";
    } else {
        document.getElementById("header").style.position = "static";
        document.getElementById("header").style.top = "auto";
        document.getElementById("header").style.left = "auto";
        document.getElementById("gap").style.marginBottom = "0";
    }
}

function expandAbout(element) {
    if (element.classList.contains("expanded")) {
        element.classList.remove("expanded");
    } else {
        element.classList.add("expanded");
    }
}