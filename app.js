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
    const cartBody = document.getElementById("cart-body");
    if (!cartBody) return;

    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    cartBody.innerHTML = "";

    let total = 0;

    cart.forEach((item, index) => {
        const product = products.find(p => p.id === item.id);
        if (!product) return;

        const subTotal = product.price * item.quantity;
        total += subTotal;

        cartBody.innerHTML += `
        <tr>
            <td>
                <img src="${product.image}" class="cart-img me-2">
                ${product.name}
            </td>
            <td>${product.price.toLocaleString()} đ</td>
            <td>
                <input type="number" min="1"
                    value="${item.quantity}"
                    onchange="updateCart(${index}, this.value)"
                    class="form-control w-50">
            </td>
            <td>${subTotal.toLocaleString()} đ</td>
            <td>
                <button class="btn btn-danger btn-sm"
                    onclick="removeCart(${index})">
                    <i class="fas fa-trash"></i>
                </button>
            </td>
        </tr>
        `;
    });

    document.getElementById("total-price").innerText =
        total.toLocaleString() + " đ";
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
                    <a href="#" class="btn btn-primary w-100 mt-2" onclick="addToCart(${product.id})">Thêm vào giỏ</a>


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
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    const item = cart.find(i => i.id === id);
    if (item) {
        item.quantity++;
    } else {
        cart.push({ id: id, quantity: 1 }); 
    }
    localStorage.setItem("cart",JSON.stringify(cart));
    alert("Đã thêm vào giỏ");
    
}

function updateCart(index, quantity) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart[index].quantity = parseInt(quantity);
    localStorage.setItem("cart", JSON.stringify(cart));
    renderCart();
}

function removeCart(index) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    if (confirm("Xóa sản phẩm này?")) {
        cart.splice(index, 1);
        localStorage.setItem("cart", JSON.stringify(cart));
        renderCart();
    }
}

function register() {
    let users = JSON.parse(localStorage.getItem("users")) || [];

    const registerForm = document.getElementById("registerForm");
    
    
        if (registerForm) {
            registerForm.addEventListener("submit", function (e) {
                e.preventDefault();
                const fullname = document.getElementById("fullname").value.trim();
                const email = document.getElementById("email").value.trim();
                const password = document.getElementById("password").value;
                
                if (!fullname || !email || !password) {
                    alert("Vui lòng nhập đầy đủ thông tin");
                    return;
                }

                const exists = users.find(u => u.email === email);
                if (exists) {
                    alert("Email đã được đăng ký");
                    return;
                }


                const newUser = {
                    fullname,
                    email,
                    password
                };

                users.push(newUser);
                localStorage.setItem("users", JSON.stringify(users));

                alert("🎉 Đăng ký thành công!");
                window.location.href = "login.html";
            });
        }
}
function login() {
    const loginForm = document.getElementById("loginForm");
    if (!loginForm) return;

    loginForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value;

        let users = JSON.parse(localStorage.getItem("users")) || [];

        const user = users.find(
            u => u.email === email && u.password === password
        );

        if (!user) {
            alert("❌ Email hoặc mật khẩu không đúng");
            return;
        }

   
        localStorage.setItem("currentUser", JSON.stringify(user));

        alert("✅ Đăng nhập thành công!");
        window.location.href = "index.html";
    });
}


login();

renderCart();