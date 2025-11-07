// Clothing Recommendation: slider, product suggestions, cart

document.addEventListener('DOMContentLoaded', () => {
    // Scroll animation for sections
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.animate-section').forEach((section) => {
        observer.observe(section);
    });
    const products = {
        shirt: [
            { id: 1, name: "Classic White Shirt", desc: "A timeless white shirt for all occasions.", price: 799, img: "https://cdn.shopify.com/s/files/1/0123/5065/2473/files/1080_White-Mainstay-Cotton-Shirt.jpg?v=1707958997&format=webp&width=1200&height=1200" },
            { id: 2, name: "Casual Checked Shirt", desc: "Perfect for a relaxed day out.", price: 699, img: "https://campussutra.com/cdn/shop/files/CSMSSRT7738_1_3b3a4a5e-5da6-48a2-9bb3-c4bfdbe43f3f.jpg?v=1731147468&width=800" },
            { id: 3, name: "Formal White Shirt", desc: "Professional white shirt for office wear.", price: 899, img: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80" },
            { id: 4, name: "Oxford Blue Shirt", desc: "Classic oxford blue shirt for formal occasions.", price: 849, img: "https://images.unsplash.com/photo-1544966503-7cc5ac882d5f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80" }
        ],
        jeans: [
            { id: 5, name: "Slim Fit Jeans", desc: "Trendy slim fit blue jeans.", price: 1199, img: "https://www.rockstarjeans.com/cdn/shop/products/RDQ0003_2.jpg?v=1673620233&width=493" },
            { id: 6, name: "Classic Black Jeans", desc: "Versatile black jeans for every wardrobe.", price: 1099, img: "https://m.media-amazon.com/images/I/515k3sc1rmL._SY741_.jpg" },
            { id: 7, name: "High Waist Jeans", desc: "Fashionable high waist jeans for women.", price: 1299, img: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80" }
        ],
        pants: [
            { id: 8, name: "Formal Black Pants", desc: "Professional black pants for office wear.", price: 999, img: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80" },
            { id: 9, name: "Casual Khaki Pants", desc: "Comfortable khaki pants for casual outings.", price: 799, img: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80" },
            { id: 10, name: "Wide Leg Pants", desc: "Trendy wide leg pants for women.", price: 899, img: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80" }
        ],
        jacket: [
            { id: 11, name: "Denim Jacket", desc: "Stylish denim jacket for cool evenings.", price: 1499, img: "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80" },
            { id: 12, name: "Leather Jacket", desc: "Premium leather jacket for a bold look.", price: 2999, img: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80" },
            { id: 13, name: "Blazer Jacket", desc: "Professional blazer for formal occasions.", price: 2499, img: "https://images.unsplash.com/photo-1544966503-7cc5ac882d5f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80" }
        ],
        dress: [
            { id: 14, name: "Summer Floral Dress", desc: "Light and breezy floral dress.", price: 899, img: "https://pinkcloset.in/cdn/shop/files/Elsa-Floral_min_3.jpg?v=1714044447&width=713" },
            { id: 15, name: "Elegant Evening Dress", desc: "Perfect for special occasions.", price: 1599, img: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80" },
            { id: 16, name: "Cocktail Dress", desc: "Stylish cocktail dress for parties.", price: 1299, img: "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80" }
        ],
        tshirt: [
            { id: 17, name: "Graphic T-Shirt", desc: "Trendy graphic tee for casual wear.", price: 499, img: "https://images-cdn.ubuy.co.in/665aaed151378f161d43a7c6-oversized-graphic-tshirt-for-men-letter.jpg" },
            { id: 18, name: "Plain Black T-Shirt", desc: "Simple and versatile black tee.", price: 399, img: "https://chriscross.in/cdn/shop/files/ChrisCrossNavyBlueCottonT-Shirt.jpg?v=1740994598&width=1000" },
            { id: 19, name: "Polo T-Shirt", desc: "Classic polo t-shirt for casual wear.", price: 599, img: "https://images.unsplash.com/photo-1544966503-7cc5ac882d5f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80" }
        ],
        skirt: [
            { id: 20, name: "Pleated Skirt", desc: "Elegant pleated skirt for outings.", price: 799, img: "https://i5.walmartimages.com/asr/d0ee8aa2-6132-42be-8f52-81dbe0cb91c6_1.c74fc8590f4e89d2e3a253ffa0499e3c.jpeg" },
            { id: 21, name: "Denim Skirt", desc: "Classic denim skirt for all seasons.", price: 899, img: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80" },
            { id: 22, name: "A-Line Skirt", desc: "Flattering A-line skirt for women.", price: 699, img: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80" }
        ],
        hoodie: [
            { id: 23, name: "Oversized Hoodie", desc: "Cozy oversized hoodie for winter.", price: 1099, img: "https://www.zamsfashion.in/cdn/shop/files/techwear-01-oversized-hoodie-zams-1-597050.jpg?v=1720537998&width=990" },
            { id: 24, name: "Zip-Up Hoodie", desc: "Comfortable zip-up hoodie.", price: 999, img: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80" },
            { id: 25, name: "Pullover Hoodie", desc: "Warm pullover hoodie for cold weather.", price: 899, img: "https://images.unsplash.com/photo-1544966503-7cc5ac882d5f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80" }
        ],
        saree: [
            { id: 26, name: "Silk Saree", desc: "Traditional silk saree for festivals.", price: 2499, img: "https://sudathi.com/cdn/shop/files/3579S2516_1.jpg?v=1709816476&width=1100" },
            { id: 27, name: "Cotton Saree", desc: "Lightweight cotton saree for daily wear.", price: 1299, img: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80" },
            { id: 28, name: "Designer Saree", desc: "Elegant designer saree for special occasions.", price: 3999, img: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80" },
            { id: 29, name: "Bridal Saree", desc: "Beautiful bridal saree for weddings.", price: 5999, img: "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80" }
        ],
        kurti: [
            { id: 30, name: "Casual Kurti", desc: "Comfortable casual kurti for daily wear.", price: 799, img: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80" },
            { id: 31, name: "Embroidered Kurti", desc: "Beautiful embroidered kurti for parties.", price: 1299, img: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80" },
            { id: 32, name: "Anarkali Kurti", desc: "Elegant Anarkali kurti for special occasions.", price: 1599, img: "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80" },
            { id: 33, name: "Palazzo Kurti", desc: "Modern palazzo kurti set for contemporary look.", price: 1899, img: "https://images.unsplash.com/photo-1544966503-7cc5ac882d5f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80" }
        ]
    };

    let cart = [];
    let currentType = "shirt";
    let filteredProducts = null; // For search results

    // Highlight matched text
    function highlight(text, query) {
        if (!query) return text;
        const regex = new RegExp(`(${query})`, 'gi');
        return text.replace(regex, '<mark>$1</mark>');
    }

    // Smart search products
    function smartSearch(query) {
        query = query.trim().toLowerCase();
        if (!query) {
            filteredProducts = null;
            displayProducts();
            return;
        }
        let results = [];
        Object.keys(products).forEach(type => {
            products[type].forEach(product => {
                // Smart matching: match any word in query to name/desc
                const words = query.split(/\s+/);
                let match = words.some(word =>
                    product.name.toLowerCase().includes(word) ||
                    product.desc.toLowerCase().includes(word) ||
                    type.toLowerCase().includes(word)
                );
                
                // Enhanced search patterns for specific categories
                if (query.includes("white") && query.includes("shirt")) {
                    if (product.name.toLowerCase().includes("white") && product.name.toLowerCase().includes("shirt")) {
                        match = true;
                    }
                }
                if (query.includes("saree") || query.includes("sarees")) {
                    if (type === "saree" || product.name.toLowerCase().includes("saree")) {
                        match = true;
                    }
                }
                if (query.includes("pant") || query.includes("pants")) {
                    if (type === "pants" || product.name.toLowerCase().includes("pant")) {
                        match = true;
                    }
                }
                if (query.includes("kurti") || query.includes("kurtis")) {
                    if (type === "kurti" || product.name.toLowerCase().includes("kurti")) {
                        match = true;
                    }
                }
                if (query.includes("jeans")) {
                    if (type === "jeans" || product.name.toLowerCase().includes("jeans")) {
                        match = true;
                    }
                }
                if (query.includes("dress") || query.includes("dresses")) {
                    if (type === "dress" || product.name.toLowerCase().includes("dress")) {
                        match = true;
                    }
                }
                if (query.includes("shirt") || query.includes("shirts")) {
                    if (type === "shirt" || product.name.toLowerCase().includes("shirt")) {
                        match = true;
                    }
                }
                if (query.includes("hoodie") || query.includes("hoodies")) {
                    if (type === "hoodie" || product.name.toLowerCase().includes("hoodie")) {
                        match = true;
                    }
                }
                if (query.includes("jacket") || query.includes("jackets")) {
                    if (type === "jacket" || product.name.toLowerCase().includes("jacket")) {
                        match = true;
                    }
                }
                if (query.includes("skirt") || query.includes("skirts")) {
                    if (type === "skirt" || product.name.toLowerCase().includes("skirt")) {
                        match = true;
                    }
                }
                if (query.includes("tshirt") || query.includes("t-shirt") || query.includes("t shirt")) {
                    if (type === "tshirt" || product.name.toLowerCase().includes("t-shirt")) {
                        match = true;
                    }
                }
                
                if (match) {
                    results.push({
                        ...product,
                        type,
                        nameHighlighted: highlight(product.name, query),
                        descHighlighted: highlight(product.desc, query)
                    });
                }
            });
        });
        filteredProducts = results;
        displayProducts(query);
    }

    // Display products for selected type or search
    function displayProducts(query = "") {
        const productContainer = document.getElementById('product-list');
        productContainer.innerHTML = '';
        const showProducts = filteredProducts || products[currentType];
        if (!showProducts || showProducts.length === 0) {
            productContainer.innerHTML = `<div style="padding:24px;text-align:center;color:#888;">No products found.</div>`;
            return;
        }
        showProducts.forEach(product => {
            const name = product.nameHighlighted || product.name;
            const desc = product.descHighlighted || product.desc;
            const type = product.type || currentType;
            const productDiv = document.createElement('div');
            productDiv.className = 'gallery-item-container';
            productDiv.innerHTML = `
                <img class="gallery-item" src="${product.img}" alt="${product.name}">
                <div class="product-info">
                    <h3>${name}</h3>
                    <p>${desc}</p>
                    <p><strong>₹${product.price}</strong></p>
                </div>
                <button class="gallery-cart-btn" onclick="addGalleryItemToCart('${name}', ${product.price}, '${product.img}')">Add to Cart</button>
            `;
            productContainer.appendChild(productDiv);
        });
    }

    // Add to cart
    window.addToCart = function(productId, type) {
        const product = products[type].find(p => p.id === productId);
        if (product) {
            cart.push(product);
            displayCart();
            alert(`${product.name} added to cart!`);
        }
    };

    // Add gallery item to cart
    window.addGalleryItemToCart = function(name, price, img) {
        cart.push({ name, price, img });
        displayCart();
        alert(`${name} added to cart!`);
    };

    // Display cart
    function displayCart() {
        const cartContainer = document.getElementById('cart-items');
        cartContainer.innerHTML = '';
        cart.forEach((item, idx) => {
            const itemDiv = document.createElement('div');
            itemDiv.className = 'cart-item';
            itemDiv.innerHTML = `
                <span>${item.name} - ₹${item.price}</span>
                <button onclick="removeFromCart(${idx})">Remove</button>
            `;
            cartContainer.appendChild(itemDiv);
        });
        const total = cart.reduce((sum, item) => sum + (item.price || 0), 0);
        document.getElementById('total-price').innerText = `Total: ₹${total}`;
    }

    // Remove from cart
    window.removeFromCart = function(idx) {
        cart.splice(idx, 1);
        displayCart();
    };

    // Checkout
    document.getElementById('checkout').addEventListener('click', () => {
        if (cart.length === 0) {
            alert('Your cart is empty!');
            return;
        }
        alert('Thank you for your purchase! (Demo)');
        cart = [];
        displayCart();
    });

    // --- SLIDER LOGIC ---
    const slides = document.querySelectorAll('.slide');
    let currentSlide = 0;

    function showSlide(index) {
        slides.forEach((slide, i) => {
            slide.classList.remove('active');
        });
        slides[index].classList.add('active');
    }

    function nextSlide() {
        currentSlide = (currentSlide + 1) % slides.length;
        showSlide(currentSlide);
    }

    let sliderInterval = setInterval(nextSlide, 2000); // Auto move every 2 seconds
    showSlide(currentSlide);

    // Add to Cart for slider
    slides.forEach((slide) => {
        slide.querySelector('.slide-cart-btn').addEventListener('click', function(e) {
            e.stopPropagation();
            const name = slide.getAttribute('data-name');
            const desc = slide.getAttribute('data-desc');
            const price = parseInt(slide.getAttribute('data-price'));
            const img = slide.getAttribute('data-img');
            cart.push({ name, desc, price, img });
            displayCart();
            alert(`${name} added to cart!`);
        });
    });

    // --- PRODUCT GALLERY LOGIC ---
    const galleryItems = document.querySelectorAll('.gallery-item');
    galleryItems.forEach(item => {
        item.addEventListener('click', function() {
            const selectedName = item.getAttribute('data-name').toLowerCase();
            recommendProducts(selectedName);
        });
    });

    // --- SMART RECOMMENDATION LOGIC ---
    function recommendProducts(selectedName) {
        let recommendations = [];
        let color = '';
        let type = '';
        
        // Extract color and type from selected item
        if (selectedName.includes('white')) color = 'white';
        if (selectedName.includes('black')) color = 'black';
        if (selectedName.includes('blue')) color = 'blue';
        if (selectedName.includes('shirt')) type = 'shirt';
        if (selectedName.includes('jeans')) type = 'jeans';
        if (selectedName.includes('dress')) type = 'dress';
        if (selectedName.includes('skirt')) type = 'skirt';
        if (selectedName.includes('hoodie')) type = 'hoodie';
        if (selectedName.includes('jacket')) type = 'jacket';
        if (selectedName.includes('sweater')) type = 'sweater';
        if (selectedName.includes('coat')) type = 'coat';
        if (selectedName.includes('blazer')) type = 'blazer';
        if (selectedName.includes('gown')) type = 'gown';
        if (selectedName.includes('t-shirt')) type = 'tshirt';
        
        // Create comprehensive recommendations with images and descriptions
        const recommendationData = {
            'white shirt': [
                {
                    name: 'Black Jeans',
                    img: 'https://m.media-amazon.com/images/I/515k3sc1rmL._SY741_.jpg',
                    desc: 'Perfect pair with white shirt',
                    price: 1099
                },
                {
                    name: 'Formal Blazer',
                    img: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80',
                    desc: 'Complete the formal look',
                    price: 2499
                },
                {
                    name: 'Leather Jacket',
                    img: 'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80',
                    desc: 'Add edge to your style',
                    price: 3999
                }
            ],
            'black jeans': [
                {
                    name: 'White Shirt',
                    img: 'https://cdn.shopify.com/s/files/1/0123/5065/2473/files/1080_White-Mainstay-Cotton-Shirt.jpg?v=1707958997&format=webp&width=1200&height=1200',
                    desc: 'Classic combination',
                    price: 799
                },
                {
                    name: 'Graphic T-Shirt',
                    img: 'https://images-cdn.ubuy.co.in/665aaed151378f161d43a7c6-oversized-graphic-tshirt-for-men-letter.jpg',
                    desc: 'Casual street style',
                    price: 599
                },
                {
                    name: 'Leather Jacket',
                    img: 'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80',
                    desc: 'Rock the edgy look',
                    price: 3999
                }
            ],
            'floral dress': [
                {
                    name: 'Denim Jacket',
                    img: 'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80',
                    desc: 'Perfect layering piece',
                    price: 1899
                },
                {
                    name: 'Summer Dress',
                    img: 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80',
                    desc: 'Another floral option',
                    price: 1299
                },
                {
                    name: 'Evening Gown',
                    img: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80',
                    desc: 'For special occasions',
                    price: 4999
                }
            ],
            'oversized hoodie': [
                {
                    name: 'Black Jeans',
                    img: 'https://m.media-amazon.com/images/I/515k3sc1rmL._SY741_.jpg',
                    desc: 'Comfortable street style',
                    price: 1099
                },
                {
                    name: 'Casual Sweater',
                    img: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80',
                    desc: 'Alternative cozy option',
                    price: 899
                },
                {
                    name: 'Winter Coat',
                    img: 'https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcROzTW1y8nJGNNBSsXOCucRngduOlfwp84oDpbBgtpgcscb41REr1xY7XDVgHWoXW433AwHC0LPXe6ZicCDolm5VbZxINlQ6cuF9Z-a5I2GXsXd4jTdngsy',
                    desc: 'For colder weather',
                    price: 2999
                }
            ]
        };
        
        // Get specific recommendations based on selected item
        const selectedKey = selectedName.toLowerCase();
        let specificRecommendations = [];
        
        // Check for exact matches first
        if (recommendationData[selectedKey]) {
            specificRecommendations = recommendationData[selectedKey];
        } else {
            // Find partial matches
            for (let key in recommendationData) {
                if (selectedKey.includes(key.split(' ')[0]) || selectedKey.includes(key.split(' ')[1])) {
                    specificRecommendations = recommendationData[key];
                    break;
                }
            }
        }
        
        // If no specific recommendations, create general ones
        if (specificRecommendations.length === 0) {
            galleryItems.forEach(item => {
                const name = item.getAttribute('data-name').toLowerCase();
                if ((color && name.includes(color)) || (type && name.includes(type))) {
                    specificRecommendations.push({
                        name: item.getAttribute('data-name'),
                        img: item.getAttribute('src'),
                        desc: 'Perfect match for your style',
                        price: Math.floor(Math.random() * 2000) + 500
                    });
                }
            });
        }
        
        // Display recommendations
        const productList = document.getElementById('product-list');
        productList.innerHTML = '';
        
        if (specificRecommendations.length === 0) {
            productList.innerHTML = '<p style="padding:24px;text-align:center;color:#888;">No recommendations found for this item.</p>';
        } else {
            specificRecommendations.forEach(product => {
                const div = document.createElement('div');
                div.className = 'gallery-item-container';
                div.innerHTML = `
                    <img class="gallery-item" src="${product.img}" alt="${product.name}">
                    <div class="product-info">
                        <h3>${product.name}</h3>
                        <p>${product.desc}</p>
                        <p><strong>₹${product.price}</strong></p>
                    </div>
                    <button class="gallery-cart-btn" onclick="addGalleryItemToCart('${product.name}', ${product.price}, '${product.img}')">Add to Cart</button>
                `;
                productList.appendChild(div);
            });
        }
    }

    // --- SEARCH LOGIC ---
    document.getElementById('search-input').addEventListener('input', function(e) {
        smartSearch(e.target.value);
    });

    document.getElementById('search-btn').addEventListener('click', function() {
        const query = document.getElementById('search-input').value;
        smartSearch(query);
    });

    // Initial setup
    displayCart();
    // Show initial products (default category or full list)
    displayProducts();

    // Allow Enter key in navbar search to trigger search
    const navSearchInput = document.getElementById('search-input');
    if (navSearchInput) {
        navSearchInput.addEventListener('keydown', function(e) {
            if (e.key === 'Enter') {
                e.preventDefault();
                smartSearch(this.value);
            }
        });
    }
});

