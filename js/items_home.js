fetch('products.json')
    .then(response => response.json())
    .then(data => {
       
        let cart = JSON.parse(localStorage.getItem('cart')) || [];

        const swiper_item_sale = document.getElementById("swiper-item-sale");
        data.forEach(product => {
            const IsInCart = cart.some( itemCart => itemCart.id === product.id );
            
            if (product.old_price) {
                let present = Math.floor((((product.old_price - product.price) / product.old_price) * 100));
                swiper_item_sale.innerHTML += ` 

                    <div class="product swiper-slide ">
                        <span class="sale-present">%${present}</span>

                        <div class="img-product">
                            <a href=""><img src="${product.img}" alt=""></a>
                        </div>

                        <div class="stars">
                            <i class="fa-solid fa-star"></i>
                            <i class="fa-solid fa-star"></i>
                            <i class="fa-solid fa-star"></i>
                            <i class="fa-solid fa-star"></i>
                            <i class="fa-solid fa-star"></i>
                        </div>

                        <p class="name-product">
                            <a href=""> ${product.name}</a>
                        </p>

                        <div class="price">
                            <p><span>$${product.price}</span></p>
                            <p class="old-price">$${product.old_price}</p>
                        </div>

                        <div class="icons">
                            <span class="btn-add-cart ${IsInCart?'active':''} " data-id="${product.id}" >
                                <i class="fa-solid fa-cart-shopping"></i>  ${IsInCart?' Item in cart ':'Add to cart'}
                            </span>
                            <span class="icon-product">
                                <i class="fa-regular fa-heart"></i>
                            </span>
                        </div>
                    </div>
                    
               `;
            }
        });



        const swiper_item_face = document.getElementById("swiper-item-face");
        data.forEach(product => {
             const IsInCart = cart.some( itemCart => itemCart.id === product.id );

            if (product.catetory == "Face" && product.old_price) {
                let present = Math.floor((((product.old_price - product.price) / product.old_price) * 100));
                swiper_item_face.innerHTML += ` 

                    <div class="product swiper-slide ">
                        <span class="sale-present">%${present}</span>

                        <div class="img-product">
                            <a href=""><img src="${product.img}" alt=""></a>
                        </div>

                        <div class="stars">
                            <i class="fa-solid fa-star"></i>
                            <i class="fa-solid fa-star"></i>
                            <i class="fa-solid fa-star"></i>
                            <i class="fa-solid fa-star"></i>
                            <i class="fa-solid fa-star"></i>
                        </div>

                        <p class="name-product">
                            <a href=""> ${product.name}</a>
                        </p>

                        <div class="price">
                            <p><span>$${product.price}</span></p>
                            <p class="old-price">$${product.old_price}</p>
                        </div>

                        <div class="icons">
                            <span class="btn-add-cart ${IsInCart?'active':''}" data-id="${product.id}">
                                <i class="fa-solid fa-cart-shopping"></i>  ${IsInCart?' Item in cart ':'Add to cart'}
                            </span>
                            <span class="icon-product">
                                <i class="fa-regular fa-heart"></i>
                            </span>
                        </div>
                    </div>
                    
               `;
            }
            else if (product.catetory == "Face") {
                swiper_item_face.innerHTML += ` 

                    <div class="product swiper-slide ">

                        <div class="img-product">
                            <a href=""><img src="${product.img}" alt=""></a>
                        </div>

                        <div class="stars">
                            <i class="fa-solid fa-star"></i>
                            <i class="fa-solid fa-star"></i>
                            <i class="fa-solid fa-star"></i>
                            <i class="fa-solid fa-star"></i>
                            <i class="fa-solid fa-star"></i>
                        </div>

                        <p class="name-product">
                            <a href=""> ${product.name}</a>
                        </p>

                        <div class="price">
                            <p><span>$${product.price}</span></p>
                        </div>

                        <div class="icons">
                            <span class="btn-add-cart ${IsInCart?'active':''}" data-id="${product.id}">
                                <i class="fa-solid fa-cart-shopping"></i>  ${IsInCart?' Item in cart ':'Add to cart'}
                            </span>
                            <span class="icon-product">
                                <i class="fa-regular fa-heart"></i>
                            </span>
                        </div>
                    </div>
                    
               `;
            }
        });


        const swiper_item_EL = document.getElementById("swiper-item-E&L");
        data.forEach(product => {
             const IsInCart = cart.some( itemCart => itemCart.id === product.id );
            if ((product.catetory == "Eyes" || product.catetory == "Lips") && product.old_price) {
                let present = Math.floor((((product.old_price - product.price) / product.old_price) * 100));
                swiper_item_EL.innerHTML += ` 

                    <div class="product swiper-slide ">
                        <span class="sale-present">%${present}</span>

                        <div class="img-product">
                            <a href=""><img src="${product.img}" alt=""></a>
                        </div>

                        <div class="stars">
                            <i class="fa-solid fa-star"></i>
                            <i class="fa-solid fa-star"></i>
                            <i class="fa-solid fa-star"></i>
                            <i class="fa-solid fa-star"></i>
                            <i class="fa-solid fa-star"></i>
                        </div>

                        <p class="name-product">
                            <a href=""> ${product.name}</a>
                        </p>

                        <div class="price">
                            <p><span>$${product.price}</span></p>
                            <p class="old-price">$${product.old_price}</p>
                        </div>

                        <div class="icons">
                            <span class="btn-add-cart ${IsInCart?'active':''}" data-id="${product.id}">
                                <i class="fa-solid fa-cart-shopping"></i>  ${IsInCart?' Item in cart ':'Add to cart'}
                            </span>
                            <span class="icon-product">
                                <i class="fa-regular fa-heart"></i>
                            </span>
                        </div>
                    </div>
                    
               `;
            }
            else if ((product.catetory == "Eyes" || product.catetory == "Lips")) {
                swiper_item_EL.innerHTML += ` 

                    <div class="product swiper-slide ">

                        <div class="img-product">
                            <a href=""><img src="${product.img}" alt=""></a>
                        </div>

                        <div class="stars">
                            <i class="fa-solid fa-star"></i>
                            <i class="fa-solid fa-star"></i>
                            <i class="fa-solid fa-star"></i>
                            <i class="fa-solid fa-star"></i>
                            <i class="fa-solid fa-star"></i>
                        </div>

                        <p class="name-product">
                            <a href=""> ${product.name}</a>
                        </p>

                        <div class="price">
                            <p><span>$${product.price}</span></p>
                        </div>

                        <div class="icons">
                            <span class="btn-add-cart ${IsInCart?'active':''}" data-id="${product.id}">
                                <i class="fa-solid fa-cart-shopping"></i>  ${IsInCart?' Item in cart ':'Add to cart'}
                            </span>
                            <span class="icon-product">
                                <i class="fa-regular fa-heart"></i>
                            </span>
                        </div>
                    </div>
                    
               `;
            }
        });




        const swiper_item_other = document.getElementById("swiper-item-other");
        data.forEach(product => {
             const IsInCart = cart.some( itemCart => itemCart.id === product.id );
            if ((product.catetory == "Nails" || product.catetory == "ToolsAccessories" || product.catetory == "SetsRemovers" ) && product.old_price) {
                let present = Math.floor((((product.old_price - product.price) / product.old_price) * 100));
                swiper_item_other.innerHTML += ` 

                    <div class="product swiper-slide ">
                        <span class="sale-present">%${present}</span>

                        <div class="img-product">
                            <a href=""><img src="${product.img}" alt=""></a>
                        </div>

                        <div class="stars">
                            <i class="fa-solid fa-star"></i>
                            <i class="fa-solid fa-star"></i>
                            <i class="fa-solid fa-star"></i>
                            <i class="fa-solid fa-star"></i>
                            <i class="fa-solid fa-star"></i>
                        </div>

                        <p class="name-product">
                            <a href=""> ${product.name}</a>
                        </p>

                        <div class="price">
                            <p><span>$${product.price}</span></p>
                            <p class="old-price">$${product.old_price}</p>
                        </div>

                        <div class="icons">
                            <span class="btn-add-cart ${IsInCart?'active':''}" data-id="${product.id}">
                                <i class="fa-solid fa-cart-shopping"></i>  ${IsInCart?' Item in cart ':'Add to cart'}
                            </span>
                            <span class="icon-product">
                                <i class="fa-regular fa-heart"></i>
                            </span>
                        </div>
                    </div>
                    
               `;
            }
            else if ((product.catetory == "Nails" || product.catetory == "ToolsAccessories" || product.catetory == "SetsRemovers" )) {
                swiper_item_other.innerHTML += ` 

                    <div class="product swiper-slide ">

                        <div class="img-product">
                            <a href=""><img src="${product.img}" alt=""></a>
                        </div>

                        <div class="stars">
                            <i class="fa-solid fa-star"></i>
                            <i class="fa-solid fa-star"></i>
                            <i class="fa-solid fa-star"></i>
                            <i class="fa-solid fa-star"></i>
                            <i class="fa-solid fa-star"></i>
                        </div>

                        <p class="name-product">
                            <a href=""> ${product.name}</a>
                        </p>

                        <div class="price">
                            <p><span>$${product.price}</span></p>
                        </div>

                        <div class="icons">
                            <span class="btn-add-cart ${IsInCart?'active':''}" data-id="${product.id}">
                                <i class="fa-solid fa-cart-shopping"></i>  ${IsInCart?' Item in cart ':'Add to cart'}
                            </span>
                            <span class="icon-product">
                                <i class="fa-regular fa-heart"></i>
                            </span>
                        </div>
                    </div>
                    
               `;
            }
        });

    })
