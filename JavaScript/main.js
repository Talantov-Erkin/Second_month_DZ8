const button = document.querySelector("#themeBtn");

if (localStorage.getItem("theme") === "dark") {
    document.querySelector(".wrapper").classList.add("dark");
}

button.onclick = () => {
    document.querySelector(".wrapper").classList.toggle("dark");
    if (document.querySelector(".wrapper").classList.contains("dark")) {
        localStorage.setItem("theme", "dark");
    } else {
        localStorage.setItem("theme", "light");
    }
};