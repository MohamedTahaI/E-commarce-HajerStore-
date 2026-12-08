updateCart();

fetch('products.json')
    .then(response => response.json())
    .then(data => {

        let all_btn_add_cart = document.querySelectorAll(".btn-add-cart");

        all_btn_add_cart.forEach(button => {

            button.addEventListener("click", (event) => {
                const productID = event.target.getAttribute("data-id");
                const productSelected = data.find(product => product.id == productID);

                addToCart(productSelected);

                const all_btn_active = document.querySelectorAll(`.btn-add-cart[data-id="${productID}"]`);
                all_btn_active.forEach(btn => {
                    btn.classList.add("active");
                    btn.innerHTML = ` <i class="fa-solid fa-cart-shopping"></i> Item in cart `;
                });
            })
        });
    });

function addToCart(product) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];

    cart.push({ ...product, quantity: 1 });
    localStorage.setItem('cart', JSON.stringify(cart));

    updateCart();
}

function updateCart() {
    const cart_item_container = document.querySelector("#cart-item");
    const checkout_item_container = document.querySelector("#checkout-item");

    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    let total_price = 0;
    let total_count = 0;

    let items_input = document.querySelector("#items");
    let total_price_input = document.querySelector("#total-price");
    let count_item_input = document.querySelector("#count-item");

    cart_item_container.innerHTML = ``;
    if (checkout_item_container) checkout_item_container.innerHTML = ``;
    if (checkout_item_container) {

        items_input.value = ``;
        total_price_input.value = ``;
        count_item_input.value = ``;
    }
    cart.forEach((item, index) => {

        let total_price_item = (item.price) * (item.quantity);
        total_price += total_price_item;
        total_count += item.quantity;


        if (checkout_item_container) {
            items_input.value += "name : " + item.name + " ----- " + "price :" + total_price_item + " ----- " + "count :" + item.quantity + "\n" + "--------------------------------------------------------" + "\n";
            total_price_input.value = total_price + 20;
            count_item_input.value = total_count;
            console.log(items_input.value);
        }

        cart_item_container.innerHTML += `
            <div class="content-item-cart">
                <div class="content-img">
                    <img src="${item.img}" alt="">
                </div>
                <div class="content-text">
                    <h5>${item.name}</h5>
                    <p >$${total_price_item}</p>
                    <div class="button-control">
                        <button class="dec-cart" data-index="${index}">-</button>
                        <span class="count-cart-product">${item.quantity}</span>
                        <button class="inc-cart" data-index="${index}">+</button>
                    </div>
                </div>
                <button class="content-trash" data-index="${index}"><i class="fa-regular fa-trash-can"></i> </button>
            </div>
        `;

        if (checkout_item_container) {
            checkout_item_container.innerHTML += `
            <div class="content-item-cart">
                <div class="content-img">
                    <img src="${item.img}" alt="">
                    <div class="content-text">
                        <h5>${item.name}</h5>
                        <p>$${total_price_item}</p>
                        <div class="button-control">
                            <button type="button" class="dec-cart" data-index ="${index}">-</button>
                            <span class="count-cart-product">${item.quantity}</span>
                            <button type="button" class="inc-cart" data-index ="${index}">+</button>
                        </div>
                    </div>
                </div>
                <button class="content-trash " data-index = "${index}">
                    <i class="fa-regular fa-trash-can"></i>
                </button>
            </div>  
        `;
        }
    });

    let price_cart_toral = document.querySelector(".price-cart-toral");
    price_cart_toral.innerHTML = '$ ' + total_price;

    let cart_item_counter = document.querySelector(".cart-item-counter");
    cart_item_counter.innerHTML = total_count;

    let count_cart = document.querySelector(".count-cart-products");
    count_cart.innerHTML = total_count;

    if (checkout_item_container) {
        let price_cart_subtotal_check = document.querySelector("#price-cart-subtotal-check");
        price_cart_subtotal_check.innerHTML = '$' + total_price;

        let price_cart_total_check = document.querySelector("#price-cart-total-check");
        price_cart_total_check.innerHTML = '$' + (total_price + 20);
    }


    let deletBtn = document.querySelectorAll('.content-trash');
    deletBtn.forEach(btn => {
        btn.addEventListener("click", (event) => {
            const itemIndex = event.target.closest('button').getAttribute('data-index');
            removeFromCart(itemIndex);
        });

    });

    const inc_item = document.querySelectorAll(".inc-cart");
    const dec_item = document.querySelectorAll(".dec-cart");

    inc_item.forEach(btn => {
        btn.addEventListener("click", (event) => {
            const IndexItem = event.target.getAttribute("data-index");
            incQuantity(IndexItem);
        })
    });

    dec_item.forEach(btn => {
        btn.addEventListener("click", (event) => {
            const IndexItem = event.target.getAttribute("data-index");
            decQuantity(IndexItem);
        })
    });
}

let nav_links = document.querySelector(".nav-links");
function Open_menu_links() {
    nav_links.classList.toggle("active");
}


let category_nav_list = document.querySelector(".category-nav-list");
function Open_Catag_List() {
    category_nav_list.classList.toggle("active");
}
let nav_item_cart = document.querySelector(".nav-cart");
function Open_item_cart() {
    nav_item_cart.classList.add("active");
}
function close_item_cart() {
    nav_item_cart.classList.remove("active");
}
function removeFromCart(index) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];

    const removeproduct = cart.splice(index, 1)[0];
    localStorage.setItem('cart', JSON.stringify(cart));

    updateCart();
    updateButtensState(removeproduct.id);
}
function updateButtensState(productID) {
    const all_btn_actives = document.querySelectorAll(`.btn-add-cart[data-id = "${productID}"]`);
    console.log((all_btn_actives));
    all_btn_actives.forEach(btn => {
        btn.classList.remove("active");
        btn.innerHTML = `<i class="fa-solid fa-cart-shopping"></i> Add to cart `;
    });
}
function incQuantity(index) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    if (cart[index].quantity < 99) {
        cart[index].quantity += 1;
    }
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCart();
}

function decQuantity(index) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    if (cart[index].quantity > 1) {
        cart[index].quantity -= 1;
    }
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCart();
}



