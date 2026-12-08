const scriptURL = "https://script.google.com/macros/s/AKfycbztG0ctr1APQDyDdL0mvS2UHYyaz28GtbJ72DIln_nQTnQ82vhm7soYSX9iT_w182K0aA/exec";

let form = document.querySelector("#form-contact");


form.addEventListener("submit", (e) => {
    e.preventDefault()

    fetch(scriptURL, {
        method: "POST",
        body: new FormData(form)
    }).then((response) => {
        setTimeout(() => {
            localStorage.removeItem("cart")
            window.location.reload()
        }, 400)
    }).catch((error) => console.error("error!", error.message))
})

