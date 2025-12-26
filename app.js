const products = [
    { 
        id: 1,
        name:'Laptop Asus ',
        price:40000000,
        image:"https://cdn2.cellphones.com.vn/insecure/rs:fill:358:358/q:90/plain/https://cellphones.com.vn/media/catalog/product/g/r/group_824.png" 
    },
    {
        id: 2,
        name : "Iphone 17 ",
        price : 40000000,
        image : "https://cdn2.cellphones.com.vn/insecure/rs:fill:358:358/q:90/plain/https://cellphones.com.vn/media/catalog/product/i/p/iphone-17-pro-256-gb.png"
    },
    {
        id: 3,
        name:'Legion 5 pro ',
        price:20000000,
        image: 'https://cdn2.cellphones.com.vn/insecure/rs:fill:358:358/q:90/plain/https://cellphones.com.vn/media/catalog/product/t/e/text_d_i_1__4_22.png'
    },
    {
        id: 4,
        name:'Asus Vivobook ',
        price:30000000,
        image:'https://cdn2.cellphones.com.vn/insecure/rs:fill:358:358/q:90/plain/https://cellphones.com.vn/media/catalog/product/t/e/text_d_i_1__4_10.png'
    }

];



function renderCart() {
    let container = document.getElementById("product-list");

    if (!container) return;

    container.innerHTML = "";

    products.forEach(product => {
        let html = `
        <div class="col-md-3 col-sm-6">
            <div class="card product-card h-100">
                <img src="${product.image}" class="card-img-top">
                <div class="card-body text-center d-flex flex-column">
                    <h5 class="card-title">${product.name}</h5>
                    <span class="price-tag mt-auto">${product.price.toLocaleString()} đ</span>
                    <button class="btn btn-primary w-100 mt-2" onClick = "addToCart(${product.id})">Thêm vào giỏ</button>
                </div>
            </div>
        </div>
        `;
        container.innerHTML += html;
    });
}
function renderProducts() {
    let container = document.getElementById("product-list");
    console.log(container);
    if (!container) return;

    container.innerHTML = "";

    products.forEach(product => {
        let html = `
        <div class="col-md-3 col-sm-6">
            <div class="card product-card h-100">
                <img src="${product.image}" class="card-img-top">
                <div class="card-body text-center d-flex flex-column">
                    <h5 class="card-title">${product.name}</h5>
                    <span class="price-tag mt-auto">${product.price.toLocaleString()   } đ</span>
                    <a href="#" class="btn btn-primary w-100 mt-2" onclick="addToCart${product.id}">Thêm vào giỏ</a>


                </div>
            </div>
        </div>
        `;
        container.innerHTML += html;
    });
    return container;
}

renderProducts();

let cart;
try {
  cart = JSON.parse(localStorage.getItem("cart")) || [];
} catch(e) {
  cart = [];
}

function addToCart(id) {
    const item = cart.find(i => i.id === id);
    if (item) {
        item.quantity++;
    } else {
        cart.push({ id: id, quantity: 1 }); 
    }
    localStorage.setItem("cart",JSON.stringify(cart));
    alert("Đã thêm vào giỏ");
}

function updateCart(index,quantity){    
    if (quantity < 1){
        alert("Số lượng tối thiểu là 1");
        renderCart();
    };
    cart[index].quantity = paraseInt(quantity);
    localStorage.setItem("cart",JSON.stringify("cart"));
    renderCart();
}

function removeCart(index) {
    let comfirmDelete = confirm("Bạn có muốn xóa không")

    if (confirmDelete) {
        cart.splice(index, 1); 
        localStorage.setItem("cart",JSON.stringify(cart));
        renderCart();
    }
}