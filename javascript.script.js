let count = 0;
let percent =
document.getElementById("percent");

let loading =setInterval(()=> {
    if (count >= 100) {
        clearInterval(loading);
    } else {
        count++;
        percent.innerHTML =count + "%";
    }
},50);