const btnSidebar = document.getElementById('btnSidebar');
const sidebarWhite = document.getElementById('sidebarWhite');
const sidebarBlack = document.getElementById('sidebarBlack');
const mealContainer = document.getElementById('mealContainer');
const sidebarLinks = document.querySelectorAll('#sidebarBlack a');
const searchNameInput = document.getElementById('searchName');
const searchLetterInput = document.getElementById('searchLetter');

let isOpen = false;

btnSidebar.addEventListener('click', () => {
    isOpen = !isOpen;

    sidebarWhite.classList.toggle('open', isOpen);
    sidebarBlack.classList.toggle('open', isOpen);
 
    btnSidebar.innerHTML = isOpen ? '<b>X</b>' : '<b>☰</b>';
   
});


async function getInitialMeals() {
    try {
        
        let res = await fetch('https://www.themealdb.com/api/json/v1/1/search.php?s=');
        let data = await res.json();
        let meals = data.meals;

        displayMeals(meals);
    } catch (error) {
        console.log(error);
    }
}
function displayMeals(meals) {
    mealContainer.innerHTML = ''; 
    meals.slice(0, 25).forEach(meal => {
        const mealDiv = document.createElement('div');
        mealDiv.className = 'col-md-3 col-sm-6 mt-4 mb-4';

        mealDiv.innerHTML = `
            <div class="position-relative image-meal">
                <img src="${meal.strMealThumb}" class="w-100 rounded-2" alt="${meal.strMeal}">
                <div class="meal-layer ">
                    <h5 class="text-black">${meal.strMeal}</h5>
                </div>
            </div>
        `;
        mealDiv.dataset.id = meal.idMeal;
        mealDiv.addEventListener("click", () => {
            getMealDetails(meal.idMeal);
        });
        
        mealContainer.appendChild(mealDiv);
    });
}

getInitialMeals();

async function getMealDetails(id) {
    try {
        let res = await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`);
        let data = await res.json();
        let meal = data.meals[0];

        displayDetails(meal);
    } catch (error) {
        console.log(error);
    }
}
function displayDetails(meal) {
    document.getElementById("mealContainer").classList.add("d-none");
    
    const detailsDiv = document.getElementById("mealDetails");
    detailsDiv.classList.remove("d-none");

    detailsDiv.innerHTML = `
        <div class="container py-4 text-white d-flex">
            <div class="col-md-4 col-lg-4" >
            <h2 class="text-center">${meal.strMeal}</h2>
            <img src="${meal.strMealThumb}" class=" d-block mx-auto my-3 img-fluid rounded p-2">
            </div>

            
            <div class="col-md-9 col-lg-9">
            <h3>Instructions</h3>
            <p>${meal.strInstructions}</p>

            <h4>Area : ${meal.strArea}</h4>
            <h4>Category : ${meal.strCategory}</h4>

            <h4>Ingredients :</h4>
            <div class="bg-bg-info-subtle">
                ${getIngredients(meal)}
            </div>

            <h4>Tags :</h4>
            <div class="mb-3">
                ${meal.strSource ? `<a href="${meal.strSource}" target="_blank" class="btn btn-success me-2">Source</a>` : ""}
                ${meal.strYoutube ? `<a href="${meal.strYoutube}" target="_blank" class="btn btn-danger">YouTube</a>` : ""}
            </div>
            </div>
        </div>
    `;
}


function getIngredients(meal) {
    let list = "";
    for (let i = 1; i <= 20; i++) {
        const ingredient = meal[`strIngredient${i}`];
        const measure = meal[`strMeasure${i}`];
        if (ingredient && ingredient.trim() !== "") {
            list += `
                <div class="d-inline-block text-black m-1 p-2 bg-info-subtle rounded">
                    ${ingredient} - ${measure}
                </div>
            `;
        }
    }
    return list;
}

// ____category__

sidebarLinks.forEach(link => {
    link.addEventListener('click', async (e) => {
        const text = e.target.textContent;
        if(text === "Categories") {
            try {
                const res = await fetch('https://www.themealdb.com/api/json/v1/1/categories.php');
                const data = await res.json();
                displayCategories(data.categories);
            } catch (err) {
                console.log(err);
            }
        }
    });
});

function displayCategories(categories) {
    mealContainer.innerHTML = '';
    categories.forEach(cat => {
        const catDiv = document.createElement('div');
        catDiv.className = 'col-md-3 col-sm-6 mt-4 mb-4';
        catDiv.innerHTML = `
            <div class="position-relative category-card text-center p-2 text-white rounded cursor-pointer">
                <img src="${cat.strCategoryThumb}" class="img-fluid rounded">
                <h5 class="mt-2">${cat.strCategory}</h5>
            </div>
        `;
        catDiv.addEventListener('click', () => {
            getMealsByCategory(cat.strCategory);
        });
        mealContainer.appendChild(catDiv);
    });
}

async function getMealsByCategory(category) {
    try {
        const res = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?c=${category}`);
        const data = await res.json();
        displayMeals(data.meals);
    } catch (err) {
        console.log(err);
    }
}

// ______Area________


sidebarLinks.forEach(link => {
    link.addEventListener('click', async (e) => {
        const text = e.target.textContent;
        if(text === "Area") {
            try {
                const res = await fetch('https://www.themealdb.com/api/json/v1/1/list.php?a=list');
                const data = await res.json();
                displayAreas(data.meals); 
            } catch(err) {
                console.log(err);
            }
        }
    });
});


function displayAreas(areas) {
    mealContainer.innerHTML = '';
    areas.forEach(area => {
        const div = document.createElement('div');
        div.className = 'col-md-3 col-sm-6 mt-3';
        div.innerHTML = `
            <div class="area-item p-3  text-white text-center rounded">
            <i class="fa-solid fa-house" style="color: #ffffff; font-size: 50px;  cursor: pointer; "></i>
 
            
        <h5 class="fs-3">
        ${area.strArea}</h5>
            </div>
        `;
        div.addEventListener('click', () => getMealsByArea(area.strArea));
        mealContainer.appendChild(div);
    });
}


async function getMealsByArea(area) {
    try {
        const res = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?a=${area}`);
        const data = await res.json();
        displayMeals(data.meals);
    } catch(err) {
        console.log(err);
    }
}
// ______________
sidebarLinks.forEach(link => {
    link.addEventListener('click', async (e) => {
        const text = e.target.textContent;
        if(text === "Search") {
            showSearchPage();
        }
    });
});

function showSearchPage() {
   
    mealContainer.innerHTML = `
        <div id="searchContainer" class="row mb-4">
            <div class="col-md-6">
                <label for="searchName" class="form-label text-white">Search by Name</label>
                <input type="text" id="searchName" class="form-control" placeholder="Enter meal name">
            </div>
            <div class="col-md-6">
                <label for="searchLetter" class="form-label text-white">Search by First Letter</label>
                <input type="text" id="searchLetter" class="form-control" maxlength="1" placeholder="Enter first letter">
            </div>
        </div>
        <div id="resultsContainer" class="row"></div>
    `;

    const searchNameInput = document.getElementById('searchName');
    const searchLetterInput = document.getElementById('searchLetter');
    const resultsContainer = document.getElementById('resultsContainer');

    function showMeals(meals) {
        resultsContainer.innerHTML = '';
        meals.forEach(meal => {
            const div = document.createElement('div');
            div.className = 'col-md-3 col-sm-6 mt-4 mb-4';
            div.innerHTML = `
                <div class="position-relative image-meal">
                    <img src="${meal.strMealThumb}" class="w-100 rounded-2" alt="${meal.strMeal}">
                    <div class="meal-layer">
                        <h5 class="text-black">${meal.strMeal}</h5>
                    </div>
                </div>
            `;
            div.addEventListener("click", () => {
                getMealDetails(meal.idMeal);
            });
            resultsContainer.appendChild(div);
        });
    }

    searchNameInput.addEventListener('input', async () => {
        const query = searchNameInput.value.trim();
        if(query) {
            const res = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`);
            const data = await res.json();
            data.meals ? showMeals(data.meals) : resultsContainer.innerHTML = `<p class="text-white">No meals found</p>`;
        } else {
            resultsContainer.innerHTML = '';
        }
    });

    searchLetterInput.addEventListener('input', async () => {
        const letter = searchLetterInput.value.trim();
        if(letter) {
            const res = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?f=${letter}`);
            const data = await res.json();
            data.meals ? showMeals(data.meals) : resultsContainer.innerHTML = `<p class="text-white">No meals found</p>`;
        } else {
            resultsContainer.innerHTML = '';
        }
    });
}

// ________ Ingredients ___________

sidebarLinks.forEach(link => {
    link.addEventListener('click', async (e) => {
        const text = e.target.textContent;
        if(text === "Ingredients") {
            showIngredientsPage();
        }
    });
});

function showIngredientsPage() {
    mealContainer.innerHTML = `
        <div id="resultsContainer" class="row"></div>
    `;

    fetch('https://www.themealdb.com/api/json/v1/1/list.php?i=list')
        .then(res => res.json())
        .then(data => {
            const resultsContainer = document.getElementById('resultsContainer');
            resultsContainer.innerHTML = '';
            data.meals.slice(0, 20).forEach(ing => {
                const div = document.createElement('div');
                div.className = 'col-md-3 col-sm-6 mt-3';
                div.innerHTML = `
                    <div class="ingredient-item p-3 text-white text-center rounded cursor-pointer ">
                    <i class="fa-solid fa-drumstick-bite" style="color: #ffffff; font-size: 70px;"></i>

                        <h5>${ing.strIngredient}</h5>
                    </div>
                `;
                div.addEventListener('click', () => getMealsByIngredient(ing.strIngredient));
                resultsContainer.appendChild(div);
            });
        })
        .catch(err => console.log(err));
}

async function getMealsByIngredient(ingredient) {
    try {
        const res = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?i=${ingredient}`);
        const data = await res.json();
        data.meals ? displayMeals(data.meals) : document.getElementById('resultsContainer').innerHTML = `<p class="text-white">No meals found</p>`;
    } catch(err) {
        console.log(err);
    }
}



const REGEX_RULES = {
    name: /^[A-Za-z ]{3,20}$/,
    email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    phone: /^01[0-2,5]\d{8}$/,
    age: /^(1[6-9]|[2-5][0-9]|60)$/,
    password: /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/
};

function validateInput(inputId, errorId, regex) {
    const input = document.getElementById(inputId);
    const error = document.getElementById(errorId);

    input.addEventListener("input", () => {
        if (regex.test(input.value)) {
            error.classList.add("d-none");
        } else {
            error.classList.remove("d-none");
        }
    });
}

// ______contact_________


sidebarLinks.forEach(link => {
    link.addEventListener("click", (e) => {
        const text = e.target.textContent.trim();

        if (text === "Contact Us") {
            showContactPage();
        }
    });
});
function showContactPage() {
    mealContainer.innerHTML = `
        <div class="container mt-5">

            <form id="contactForm" class="mt-5">

            <div class="mb-3 d-flex gap-2">
            <input id="nameInput" type="text" class="form-control" placeholder="Enter your Name">
            <input id="emailInput" type="email" class="form-control" placeholder="Enter your Email">
        </div>
        
        <p id="nameError" class="text-danger d-none  bg-danger-subtle">Enter valid name (3-20 letters)</p>
        <p id="emailError" class="text-danger d-none  bg-danger-subtle">Enter a valid email</p>
        

                <div class="mb-3 d-flex gap-2">
                    <input id="phoneInput" type="tel" class="form-control" placeholder="Enter your Phone">
                    <input id="ageInput" type="number" class="form-control" placeholder="Enter your Age">
                </div>
                <p id="phoneError" class="text-danger d-none  bg-danger-subtle">Enter valid phone number</p>
                <p id="ageError" class="text-danger d-none  bg-danger-subtle">Enter valid age (16-60)</p>

                <div class="mb-3 d-flex gap-2">
                    <input id="passwordInput" type="password" class="form-control" placeholder="Enter your Password">
                    <input id="repasswordInput" type="password" class="form-control" placeholder="Confirm Password">
                </div>
                <p id="passwordError" class="text-danger d-none  bg-danger-subtle">Password must be 8 chars with letters & numbers</p>
                <p id="repasswordError" class="text-danger d-none  bg-danger-subtle">Passwords do not match</p>

                <button type="submit" class="btn btn-outline-danger d-block mx-auto">Send</button>
            </form>
        </div>
    `;

    validateInput("nameInput", "nameError", REGEX_RULES.name);
    validateInput("emailInput", "emailError", REGEX_RULES.email);
    validateInput("phoneInput", "phoneError", REGEX_RULES.phone);
    validateInput("ageInput", "ageError", REGEX_RULES.age);
    validateInput("passwordInput", "passwordError", REGEX_RULES.password);

    const passwordInput = document.getElementById("passwordInput");
    const repasswordInput = document.getElementById("repasswordInput");
    const repasswordError = document.getElementById("repasswordError");

    repasswordInput.addEventListener("input", () => {
        if (repasswordInput.value === passwordInput.value) {
            repasswordError.classList.add("d-none");
        } else {
            repasswordError.classList.remove("d-none");
        }
    });
}



