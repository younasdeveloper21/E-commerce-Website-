  
// =============================================
// =============== index =======================
// =============================================

// const { jsx } = require("react/jsx-runtime") ;

// let wishlistCount = document.getElementById("wishlistCount").value;
// wishlistCount = Number(wishlistCount);
// Index.html code 

//array for adding products
const products = [
    {
        id:1,
        name:"Running Shoes",
        price:49,
        image:"shoes.png"
    },

    {
        id:2,
        name:"Smart Watch",
        price:89,
        image:"watch.png"
    },

    {
        id:3,
        name:"Leather Bag",
        price:65,
        image:"bag.png"
    },

    {
        id:4,
        name:"Premium T-Shirt",
        price:25,
        image:"t-shirt.png"
    },
];

// Now function for array
const productContainer = document.querySelector(".product-container");

function displayProducts(){
    productContainer.innerHTML = "";

    products.forEach((product)=>{
        productContainer.innerHTML += `<div class = "product-card"> 
        <img src = "${product.image}" alt"">
        <h3>${product.name}</h3>
        <p>$${product.price}</p>

            <div class="product-buttons">
                        <button class="wishlist-btn">
                            <i class="fa-regular fa-heart"></i>
                        </button>

                        <button class="cart-btn"><i class="fa-solid fa-cart-shopping"></i> Add To Cart</button>
                    </div>

        `;
    });
}
const wishlistContainer = document.querySelector(".wishlist-container");

if(productContainer){
    displayProducts();
}

let  shopBtn = document.querySelector(".shop-btn");
let h1 = document.getElementById("hero-h1");
if(shopBtn){
    shopBtn.addEventListener("click" , function(){
    alert("Thanks For visiting to our website. \nShopping is currently unable!\nYou can shop latter")
});
}

let search = document.querySelector("#searchBtn");

search.addEventListener("click" , function(){
    alert("404 Found!\nPlease check your connection")
})


const subscribeForm = document.querySelector("#subscribeForm");
if(subscribeForm){
    subscribeForm.addEventListener("submit", function(e){
    e.preventDefault();
    alert("Thanks For Subscribing ❤️");
    subscribeForm.reset();
})
}



//=============================================================
//==================== wishlist.html ==========================
//=============================================================


let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

//wishlist container

// const wishlistContainer = document.querySelector(".wishlist-container");

//A function for displaying a wishlilst

function displayWishlist(){
    wishlistContainer.innerHTML = "";


    if (wishlist.length === 0){
        console.log("Wishlist is running...");
        wishlistContainer.innerHTML = `
            <div class = "empty-wishlist">
                    <img src = "empty.jpg" alt = "">
                    <h2>Your Wishlist is empty </h2>
                    <p>Add your favourible products.</p>
                    <a href = "index.html">Go Shopping</a>
                    </div>
        `;
        return ;
    }
    
        wishlist.forEach((product)=>{
            wishlistContainer.innerHTML += `
                <div class = "wishlist-card">
                <img src = "${product.image}" alt="${product.name}">
                <h3>${product.name}</h3>
                <p>$${product.price}</p>
                <button class = "remove-btn" onclick = "removeWishlist(${product.id})">Remove</button>
                </div>
            `;
        });
    
}
function removeWishlist(id){
    wishlist = wishlist.filter((product) =>
        product.id !== id);

        localStorage.setItem("wishlist" , JSON.stringify(wishlist));
        
        displayWishlist();
        
wishlistCounter();
}


const wishlistButtons = document.querySelectorAll(".wishlist-btn");


wishlistButtons.forEach((button,index) => {
    button.addEventListener("click" , () => {
        // alert("Added To Wishlist");
        const exists = wishlist.find((item) => item.id === products[index].id);

        if(!exists){
            wishlist.push(products[index]);
            // wishlistCount+=1;
            localStorage.setItem("wishlist" ,JSON.stringify(wishlist));
            console.log(localStorage.getItem("wishlist"));
            alert("Do you want to add  in wishlist")
wishlistCounter();
        }else{
            alert("Already Added ❤️ \nclick ok to go back")
        }
    });
});
if (wishlistContainer){
    displayWishlist(); 
}

function wishlistCounter (){
    const wishlistCount = document.querySelector("#wishlistCount");
    if (wishlistCount){
        wishlistCount.textContent = wishlist.length;
    }
}
wishlistCounter();

 
// ===============================================
// ================= cart.html ===================
// ===============================================

let cart = JSON.parse(localStorage.getItem("cart")) || [];
let cartContainer = document.querySelector(".cart-container");

// for counting cart items
function updateCartCount() {

    const cartCount = document.querySelector("#cartCount");

    if (cartCount) {
        cartCount.textContent = cart.length;
    }

}
updateCartCount();

// for remove cart item


// for adding item to cart

function displayCart(){
    // console.log("hello");
    cartContainer.innerHTML = "";
    // cart.JSON.parse(localStorage.getItem("cart")) || [];
    if(cart.length === 0){
        cartContainer.innerHTML = `
            <div class = "empty-cart">
            <img src = "empty-cart.jpg" >
            <p>Add some products to your cart.</p>
            <a href = "index.html">Go Shopping</a>
            </div>
        `;
        return;
    }

    cart.forEach((product) => {
        cartContainer.innerHTML += `
            <div class = "cart-card">
            <img src = "${product.image}" alt = "${product.name}">
            <h3>${product.name}</h3>
            <p>$${product.price}</p>
            
            <button class = "remove-cart-btn" onclick = "removeCart(${product.id})">Remove</button>
            </div>
        `
    });
}

const cartButtons = document.querySelectorAll(".cart-btn");

cartButtons.forEach((button,index) =>{
    button.addEventListener("click", () =>{
        const exist = cart.find(item => item.id === products[index].id);

        if (!exist){
            cart.push({
                ...products[index],
                 quantity:1
            });

            localStorage.setItem("cart" , JSON.stringify(cart));

            alert ("Do You want to add in Cart");
updateCartCount();
        }else{
            alert("Already Added to Cart");
        }
    });
});

if (cartContainer){
    displayCart();
}
function removeCart(id) {
    // alert(id);
    console.log("hello Younas");
    cart = cart.filter(product => product.id !== id);

    localStorage.setItem("cart", JSON.stringify(cart));

    displayCart();

    updateCartCount();
}

// removeCart();

let total = 0;
let totalPrice = cart.forEach(product => {total += product.price;});

if (totalPrice){
    document.querySelector("#totalPrice").textContent = total;
}
updateCartCount();

// ====================================
// ============== Contact =============
// ====================================

const contactForm = document.querySelector("#contactForm");
if (contactForm){
    contactForm.addEventListener("submit", function(e){
        e.preventDefault();
        alert("Message Successfully Sent 🎉");
        contactForm.reset();
    });
} 