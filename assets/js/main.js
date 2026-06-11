window.addEventListener("load", () => {

    const loader = document.getElementById("loader");

    loader.style.opacity = "0";

    setTimeout(() => {
        loader.style.display = "none";
    }, 800);

});
window.addEventListener("load", () => {

    const loader = document.getElementById("loader");

    if(loader){
        loader.style.opacity = "0";

        setTimeout(() => {
            loader.style.display = "none";
        }, 800);
    }

});
const cursor = document.getElementById("cursor");

if(cursor){

    document.addEventListener("mousemove", (e) => {

        cursor.style.left = e.clientX + "px";
        cursor.style.top = e.clientY + "px";

    });

}
const links = document.querySelectorAll(
    "a, button, .promo-card, .vip-card, .event-box"
);


