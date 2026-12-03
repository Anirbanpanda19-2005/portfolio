    let ee=0;

    function e(){
        if (ee% 2 == 0) {
            document.getElementById("me").style.display = "block";
            document.getElementById("g").style.transform="rotate(180deg)";
            document.getElementById("g").style.transition="1s all ease";
            document.getElementById("me1").style.display = "none";
            document.getElementById("me2").style.display = "none";

            ee++;

        }
        else {
            document.getElementById("me").style.display = "none";
            document.getElementById("g").style.transform="rotate(0deg)";
            document.getElementById("g").style.transition="1s all ease";
            ee++;
        }
    }


     let yy=0;

    function y(){
        if (yy % 2 == 0) {
            document.getElementById("me1").style.display = "block";
            document.getElementById("me").style.display = "none";
             document.getElementById("n1").style.transform="rotate(180deg)";
            document.getElementById("n1").style.transition="1s all ease";
            document.getElementById("me2").style.display = "none";

            yy++;

        }
        else {
           document.getElementById("me1").style.display = "none";
             document.getElementById("n1").style.transform="rotate(0deg)";
            document.getElementById("n1").style.transition="1s all ease";
            yy++;
        }
    }




     let ee1=0;

    function e1(){
        if (ee1% 2 == 0) {
            document.getElementById("me2").style.display = "block";
            document.getElementById("me1").style.display = "none";
             document.getElementById("n2").style.transform="rotate(180deg)";
            document.getElementById("n2").style.transition="1s all ease";
            document.getElementById("me").style.display = "none";

            ee1++;

        }
        else {
            document.getElementById("me2").style.display = "none";
             document.getElementById("n2").style.transform="rotate(0deg)";
            document.getElementById("n2").style.transition="1s all ease";
            ee1++;
        }
    }