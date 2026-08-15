function setQuery(query) {

    const input = document.getElementById("searchInput");

    if (input) {
        input.value = query;
        input.focus();
    }

}


document.addEventListener("DOMContentLoaded", function () {

    const input = document.getElementById("searchInput");

    if (input) {

        input.addEventListener("keydown", function (event) {

            if (event.key === "Enter") {

                event.preventDefault();

                searchProducts();

            }

        });

    }

});



const searchMap = {


    shoes: {
        type: "category",
        value: "shoes"
    },

    shoe: {
        type: "category",
        value: "shoes"
    },

    "school shoes": {
        type: "subcategory",
        value: "school shoes"
    },

    "school shoe": {
        type: "subcategory",
        value: "school shoes"
    },

    sneakers: {
        type: "subcategory",
        value: "casual shoes"
    },

    sneaker: {
        type: "subcategory",
        value: "casual shoes"
    },

    "running shoes": {
        type: "subcategory",
        value: "running shoes"
    },

    "running shoe": {
        type: "subcategory",
        value: "running shoes"
    },

    "sports shoes": {
        type: "subcategory",
        value: "sports shoes"
    },

    "sports shoe": {
        type: "subcategory",
        value: "sports shoes"
    },

    "casual shoes": {
        type: "subcategory",
        value: "casual shoes"
    },

    "casual shoe": {
        type: "subcategory",
        value: "casual shoes"
    },


    clothes: {
        type: "category",
        value: "clothes"
    },

    clothing: {
        type: "category",
        value: "clothes"
    },

    dress: {
        type: "subcategory",
        value: "dresses"
    },

    dresses: {
        type: "subcategory",
        value: "dresses"
    },

    shirt: {
        type: "subcategory",
        value: "shirts"
    },

    shirts: {
        type: "subcategory",
        value: "shirts"
    },

    "t shirt": {
        type: "subcategory",
        value: "t-shirts"
    },

    "t-shirt": {
        type: "subcategory",
        value: "t-shirts"
    },

    tshirt: {
        type: "subcategory",
        value: "t-shirts"
    },

    jeans: {
        type: "subcategory",
        value: "jeans"
    },

    jean: {
        type: "subcategory",
        value: "jeans"
    },

    hoodie: {
        type: "subcategory",
        value: "hoodies"
    },

    hoodies: {
        type: "subcategory",
        value: "hoodies"
    },


    toy: {
        type: "category",
        value: "toys"
    },

    toys: {
        type: "category",
        value: "toys"
    },

    "remote control": {
        type: "subcategory",
        value: "remote control toys"
    },

    "remote control car": {
        type: "subcategory",
        value: "remote control toys"
    },

    "building blocks": {
        type: "subcategory",
        value: "educational toys"
    },

    "teddy bear": {
        type: "subcategory",
        value: "soft toys"
    },

    "soft toy": {
        type: "subcategory",
        value: "soft toys"
    },

    "drawing set": {
        type: "subcategory",
        value: "art toys"
    },



    mobile: {
        type: "category",
        value: "mobiles"
    },

    mobiles: {
        type: "category",
        value: "mobiles"
    },

    phone: {
        type: "category",
        value: "mobiles"
    },

    phones: {
        type: "category",
        value: "mobiles"
    },

    smartphone: {
        type: "category",
        value: "mobiles"
    },

    smartphones: {
        type: "category",
        value: "mobiles"
    },



    laptop: {
        type: "category",
        value: "laptops"
    },

    laptops: {
        type: "category",
        value: "laptops"
    },

    notebook: {
        type: "category",
        value: "laptops"
    },



    headphone: {
        type: "category",
        value: "headphones"
    },

    headphones: {
        type: "category",
        value: "headphones"
    },

    headset: {
        type: "category",
        value: "headphones"
    },

    headsets: {
        type: "category",
        value: "headphones"
    },



    bag: {
        type: "category",
        value: "bags"
    },

    bags: {
        type: "category",
        value: "bags"
    },

    backpack: {
        type: "subcategory",
        value: "backpack"
    },

    backpacks: {
        type: "category",
        value: "bags"
    },



    watch: {
        type: "category",
        value: "watches"
    },

    watches: {
        type: "category",
        value: "watches"
    },

    smartwatch: {
        type: "subcategory",
        value: "smartwatch"
    },

    "smart watch": {
        type: "subcategory",
        value: "smartwatch"
    },



    beauty: {
        type: "category",
        value: "beauty"
    },

    makeup: {
        type: "category",
        value: "beauty"
    },

    lipstick: {
        type: "subcategory",
        value: "lipstick"
    },

    skincare: {
        type: "subcategory",
        value: "skincare"
    },

    moisturizer: {
        type: "subcategory",
        value: "skincare"
    },


    home: {
        type: "category",
        value: "home"
    },

    lamp: {
        type: "subcategory",
        value: "lighting"
    },

    lights: {
        type: "subcategory",
        value: "lighting"
    },

    cushion: {
        type: "subcategory",
        value: "cushions"
    },

    cushions: {
        type: "subcategory",
        value: "cushions"
    },



    kitchen: {
        type: "category",
        value: "kitchen"
    },

    kettle: {
        type: "subcategory",
        value: "electric kettle"
    },

    cookware: {
        type: "subcategory",
        value: "cookware"
    },



    fitness: {
        type: "category",
        value: "fitness"
    },

    gym: {
        type: "category",
        value: "fitness"
    },

    yoga: {
        type: "subcategory",
        value: "yoga"
    },

    "yoga mat": {
        type: "subcategory",
        value: "yoga"
    },

    dumbbell: {
        type: "subcategory",
        value: "dumbbells"
    },

    dumbbells: {
        type: "subcategory",
        value: "dumbbells"
    },


  

    gaming: {
        type: "category",
        value: "gaming"
    },

    mouse: {
        type: "subcategory",
        value: "gaming mouse"
    },

    "gaming mouse": {
        type: "subcategory",
        value: "gaming mouse"
    },

    keyboard: {
        type: "subcategory",
        value: "gaming keyboard"
    },

    "gaming keyboard": {
        type: "subcategory",
        value: "gaming keyboard"
    },



    book: {
        type: "category",
        value: "books"
    },

    books: {
        type: "category",
        value: "books"
    },

    novel: {
        type: "category",
        value: "books"
    },

    novels: {
        type: "category",
        value: "books"
    },

    programming: {
        type: "subcategory",
        value: "programming"
    },

    java: {
        type: "subcategory",
        value: "programming"
    }

};



function detectProductType(query) {

    const normalized = query
        .toLowerCase()
        .replace(/[₹,]/g, "")
        .replace(/\s+/g, " ")
        .trim();

    const keywords = Object.keys(searchMap)
        .sort((a, b) => b.length - a.length);


    for (const keyword of keywords) {

        if (normalized.includes(keyword)) {

            return searchMap[keyword];

        }

    }


    return null;

}



function isSupportedProductSearch(query) {

    const normalized = query
        .toLowerCase()
        .replace(/[₹,]/g, "")
        .replace(/\s+/g, " ")
        .trim();

    const keywords = Object.keys(searchMap)
        .sort((a, b) => b.length - a.length);


    return keywords.some(keyword =>
        normalized.includes(keyword)
    );

}




function detectPriceFilter(query) {

    const cleanQuery = query
        .toLowerCase()
        .replace(/,/g, "")
        .replace(/₹/g, "")
        .trim();



    let match = cleanQuery.match(
        /(?:above|over|more than|greater than|higher than)\s*(\d+)/
    );


    if (match) {

        return {

            type: "above",

            price: parseInt(match[1])

        };

    }


    match = cleanQuery.match(
        /(?:under|below|less than|within|max|maximum)\s*(\d+)/
    );


    if (match) {

        return {

            type: "under",

            price: parseInt(match[1])

        };

    }



    match = cleanQuery.match(
        /₹?\s*(\d+)/
    );


    if (match) {

        return {

            type: "under",

            price: parseInt(match[1])

        };

    }


    return {

        type: "none",

        price: Infinity

    };

}



function detectUserType(query) {

    const q = query.toLowerCase();


    if (
        q.includes("beginner") ||
        q.includes("beginners") ||
        q.includes("new user") ||
        q.includes("new to")
    ) {

        return "beginner";

    }


    if (
        q.includes("men") ||
        q.includes("man") ||
        q.includes("male")
    ) {

        return "men";

    }


    if (
        q.includes("women") ||
        q.includes("woman") ||
        q.includes("female")
    ) {

        return "women";

    }


    if (
        q.includes("kids") ||
        q.includes("children") ||
        q.includes("child")
    ) {

        return "kids";

    }


    if (
        q.includes("student") ||
        q.includes("students")
    ) {

        return "students";

    }


    return "";

}


function detectPreferences(query) {

    const q = query.toLowerCase();

    const preferences = [];


    if (
        q.includes("lightweight") ||
        q.includes("light weight")
    ) {

        preferences.push("lightweight");

    }


    if (
        q.includes("comfortable") ||
        q.includes("comfort")
    ) {

        preferences.push("comfortable");

    }


    if (q.includes("wireless")) {

        preferences.push("wireless");

    }


    if (
        q.includes("waterproof") ||
        q.includes("water resistant")
    ) {

        preferences.push("water");

    }


    if (q.includes("summer")) {

        preferences.push("summer");

    }


    if (
        q.includes("formal") ||
        q.includes("office")
    ) {

        preferences.push("formal");

    }


    if (
        q.includes("gaming") ||
        q.includes("gamer")
    ) {

        preferences.push("gaming");

    }


    if (
        q.includes("educational") ||
        q.includes("education")
    ) {

        preferences.push("educational");

    }


    return preferences;

}



function matchesPreferences(product, preferences) {

    if (preferences.length === 0) {

        return true;

    }


    const productText = (

        (product.name || "") + " " +

        (product.category || "") + " " +

        (product.subcategory || "") + " " +

        (product.brand || "") + " " +

        (product.features || []).join(" ")

    ).toLowerCase();


    return preferences.every(preference => {

        if (preference === "water") {

            return (
                productText.includes("water") ||
                productText.includes("resistant")
            );

        }


        return productText.includes(preference);

    });

}



function searchProducts() {

    const input =
        document.getElementById("searchInput");

    const results =
        document.getElementById("results");

    const details =
        document.getElementById("productDetails");



    if (results) {

        results.innerHTML = "";

    }


    if (details) {

        details.innerHTML = "";

    }


    const query =
        input.value.trim().toLowerCase();


    if (query === "") {

        alert(
            "Please enter what you are looking for."
        );

        return;

    }

    const productType =
        detectProductType(query);


    const supportedProduct =
        isSupportedProductSearch(query);


    if (!supportedProduct || !productType) {

        results.innerHTML = `

            <div class="no-results">

                <h2>
                     This product is not found in our store!!
                </h2>

                <p>
                    We couldn't find this product in our store.
                </p>

                <p>
                    Try searching for another available product...
                </p>

            </div>

        `;

        return;

    }


    const priceFilter =
        detectPriceFilter(query);


    const maxPrice =
        priceFilter.price;


    const userType =
        detectUserType(query);


    const preferences =
        detectPreferences(query);


    let category = "";

    let subcategory = "";


    if (productType.type === "category") {

        category =
            productType.value;

    }


    else if (productType.type === "subcategory") {

        subcategory =
            productType.value;

    }


    let filteredProducts = products.filter(product => {



        let categoryMatch = true;


        if (category !== "") {

            categoryMatch =
                String(product.category || "")
                    .toLowerCase() ===
                category.toLowerCase();

        }


        let subcategoryMatch = true;


        if (subcategory !== "") {

            subcategoryMatch =
                String(product.subcategory || "")
                    .toLowerCase() ===
                subcategory.toLowerCase();

        }


        let userMatch = true;


        if (userType !== "") {

            const suitable =
                Array.isArray(product.suitableFor)
                    ? product.suitableFor
                    : [product.suitableFor];


            userMatch =
                suitable.some(item =>

                    String(item || "")
                        .toLowerCase() ===
                    userType.toLowerCase()

                );

        }


        const preferenceMatch =
            matchesPreferences(
                product,
                preferences
            );


        let priceMatch = true;

        if (priceFilter.type === "under") {

            priceMatch =
                Number(product.price) <=
                priceFilter.price;

        }


        else if (priceFilter.type === "above") {

            priceMatch =
                Number(product.price) >
                priceFilter.price;

        }


        return (

            categoryMatch &&

            subcategoryMatch &&

            userMatch &&

            preferenceMatch &&

            priceMatch

        );

    });



    filteredProducts.sort(

        (a, b) =>
            Number(a.price) -
            Number(b.price)

    );



    displayResults(

        query,

        category,

        subcategory,

        maxPrice,

        priceFilter,

        userType,

        preferences,

        filteredProducts

    );

}



function getMatchReasons(

    product,

    maxPrice,

    priceFilter,

    userType,

    preferences,

    category,

    subcategory

) {

    const reasons = [];



    if (

        category &&

        String(product.category || "").toLowerCase() ===
        category.toLowerCase()

    ) {

        reasons.push(

            `✓ Matches the ${category} category`

        );

    }



    if (

        subcategory &&

        String(product.subcategory || "").toLowerCase() ===
        subcategory.toLowerCase()

    ) {

        reasons.push(

            `✓ Matches the ${subcategory} you requested`

        );

    }


    if (priceFilter.type === "under") {

        reasons.push(

            `✓ Under ₹${priceFilter.price.toLocaleString()}`

        );

    }


    else if (priceFilter.type === "above") {

        reasons.push(

            `✓ Above ₹${priceFilter.price.toLocaleString()}`

        );

    }



    if (userType) {

        const suitable =
            Array.isArray(product.suitableFor)
                ? product.suitableFor
                : [product.suitableFor];


        if (

            suitable.some(item =>

                String(item || "").toLowerCase() ===
                userType.toLowerCase()

            )

        ) {

            reasons.push(

                `✓ Suitable for ${userType}`

            );

        }

    }



    preferences.forEach(preference => {


        const productText = (

            (product.features || []).join(" ") +

            " " +

            (product.name || "") +

            " " +

            (product.category || "") +

            " " +

            (product.subcategory || "")

        ).toLowerCase();


        if (

            preference === "water" &&

            (

                productText.includes("water") ||

                productText.includes("resistant")

            )

        ) {

            reasons.push(

                "✓ Water-resistant feature"

            );

        }


        else if (

            productText.includes(preference)

        ) {

            reasons.push(

                `✓ Has ${preference} features`

            );

        }

    });



    if (reasons.length === 0) {

        reasons.push(

            "✓ Matches your product search"

        );

    }


    return reasons;

}


function displayResults(

    query,

    category,

    subcategory,

    maxPrice,

    priceFilter,

    userType,

    preferences,

    filteredProducts

) {

    const results =
        document.getElementById("results");


    if (filteredProducts.length === 0) {

        let priceMessage = "";


        if (priceFilter.type === "above") {

            priceMessage = `

                <p>
                    No ${subcategory || category || "products"}
                    were found above
                    ₹${priceFilter.price.toLocaleString()}.
                </p>

            `;

        }


        else if (priceFilter.type === "under") {

            priceMessage = `

                <p>
                    No ${subcategory || category || "products"}
                    were found under
                    ₹${priceFilter.price.toLocaleString()}.
                </p>

            `;

        }


        results.innerHTML = `

            <div class="no-results">

                <h2>
                     No matching products found
                </h2>

                ${priceMessage}

                <p>
                    Try another search or change your price filter.
                </p>

            </div>

        `;

        return;

    }

    const productName =

        subcategory ||

        category ||

        "Product search";

    let priceText = "";


    if (priceFilter.type === "under") {

        priceText = `

            <p>

                <b>Price:</b>

                Under ₹${priceFilter.price.toLocaleString()}

            </p>

        `;

    }


    else if (priceFilter.type === "above") {

        priceText = `

            <p>

                <b>Price:</b>

                Above ₹${priceFilter.price.toLocaleString()}

            </p>

        `;

    }


    results.innerHTML = `

        <div class="ai-understanding">

            <h2>
                🤖 AI understood your request
            </h2>

            <p>

                <b>Product:</b>

                ${productName}

            </p>

            ${priceText}

            ${
                userType
                ? `

                    <p>

                        <b>For:</b>

                        ${userType}

                    </p>

                `
                : ""
            }

        </div>


        <h2>

             ${filteredProducts.length}

            Matching Product
            ${filteredProducts.length > 1 ? "s" : ""}

        </h2>


        <p>

            Showing products related to:

            <b>${query}</b>

        </p>

    `;



    filteredProducts.forEach(product => {

        addProductCard(

            results,

            product,

            maxPrice,

            priceFilter,

            userType,

            preferences,

            category,

            subcategory

        );

    });

}



function addProductCard(

    results,

    product,

    maxPrice,

    priceFilter,

    userType,

    preferences,

    category,

    subcategory

) {

    const reasons =

        getMatchReasons(

            product,

            maxPrice,

            priceFilter,

            userType,

            preferences,

            category,

            subcategory

        );


    results.innerHTML += `

        <div class="product-card">


            <!-- PRODUCT IMAGE -->

            <img

                src="${product.image}"

                alt="${product.name}"

                class="product-image"

                onerror="this.style.display='none';"

            >


            <!-- PRODUCT INFORMATION -->

            <div class="product-info">


                <!-- AI BADGE -->

                <span class="match-badge">

                    ✨ AI Recommended

                </span>


                <!-- PRODUCT NAME -->

                <h3>

                    ${product.name}

                </h3>


                <!-- BRAND -->

                ${
                    product.brand
                    ? `

                        <p>

                            <b>Brand:</b>

                            ${product.brand}

                        </p>

                    `
                    : ""
                }


                <!-- RATING -->

                <div class="product-rating">

                    ⭐ ${product.rating}

                </div>


                <!-- PRICE -->

                <div class="price">

                    ₹${Number(product.price).toLocaleString()}

                </div>


                <!-- FEATURES -->

                <div class="features">

                    ${(product.features || [])

                        .map(feature => `

                            <span>

                                ${feature}

                            </span>

                        `)

                        .join("")}

                </div>


                <!-- WHY THIS MATCHES -->

                <div class="match">

                    <b>

                     Why this matches?

                    </b>


                    ${reasons

                        .map(reason => `

                            <p>

                                ${reason}

                            </p>

                        `)

                        .join("")}

                </div>


                <!-- VIEW PRODUCT -->

                <button

                    class="details-btn"

                    onclick="viewProduct(${product.id})"

                >

                    View Product

                </button>


            </div>

        </div>

    `;

}


function viewProduct(productId) {

    const product =

        products.find(

            item =>
                item.id === productId

        );


    if (!product) {

        return;

    }


    const details =

        document.getElementById(
            "productDetails"
        );


    if (!details) {

        return;

    }


    details.innerHTML = `

        <div class="product-detail-card">


            <img

                src="${product.image}"

                alt="${product.name}"

                class="product-image"

            >


            <h2>

                ${product.name}

            </h2>


            <p>

                <b>Brand:</b>

                ${product.brand || "Various"}

            </p>


            <p>

                <b>Category:</b>

                ${product.category}

            </p>


            <p>

                <b>Type:</b>

                ${product.subcategory || "General"}

            </p>


            <p>

                <b>Rating:</b>

                ⭐ ${product.rating}

            </p>


            <h3>

                ₹${Number(product.price).toLocaleString()}

            </h3>


            <p>

                ${(product.features || []).join(" • ")}

            </p>


        </div>

    `;


    details.scrollIntoView({

        behavior: "smooth",

        block: "start"

    });

}