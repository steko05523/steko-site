const products = [
    { name: "Шаурма маленькая", price: 160, category: "Шаурма" },
    { name: "Шаурма средняя", price: 220, category: "Шаурма" },
    { name: "Шаурма большая", price: 270, category: "Шаурма" },

    { name: "Шаурма с фри маленькая", price: 150, category: "Шаурма с фри" },
    { name: "Шаурма с фри средняя", price: 200, category: "Шаурма с фри" },
    { name: "Шаурма с фри большая", price: 250, category: "Шаурма с фри" },

    { name: "Лилипутгер", price: 130, category: "Бургеры", image: "images/Лилип.png" },
    { name: "Чикен Бургер", price: 200, category: "Бургеры" },
    { name: "Биг Босс", price: 250, category: "Бургеры" },
    { name: "Огнестеко обычный", price: 240, category: "Бургеры" },
    { name: "Огнестеко большой", price: 300, category: "Бургеры" },

    { name: "Трезубец 🔱", price: 250, category: "Фирменное блюдо" },

    { name: "Хот-дог классический", price: 150, category: "Хот-доги" },
    { name: "Хот-дог острый", price: 150, category: "Хот-доги" },

    { name: "Твистер", price: 200, category: "Твистеры" },
    { name: "Твистер Макс", price: 270, category: "Твистеры" },

    { name: "Курица гриль", price: 800, category: "Гриль" }
];

const menu = document.getElementById("menu");

menu.innerHTML = products.map((product, index) => {
    return `
        <div class="product">
            <img src="${product.image}" alt="${product.name}" class="product-image">
            <p>${product.category}</p>
            <div class="price">${product.price} ₽</div>
            <button onclick="addToCart(${index})">
                Добавить в корзину
            </button>
        </div>
    `;
}).join("");

let cart = [];

function addToCart(index) {
    cart.push(products[index]);
    alert("Добавлено: " + products[index].name);
}

console.log("СТЕКО: меню загружено!");