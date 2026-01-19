/**
 * NutriPlan - Main Entry Point
 * 
 * This is the main entry point for the application.
 * Import your modules and initialize the app here.
 */

let navLinks = document.querySelectorAll(".nav-link");
let sections = document.querySelectorAll("section");

let searchFiltersSection = document.getElementById('search-filters-section');
let mealCategoriesSection = document.getElementById('meal-categories-section'); 
let allMealsSection = document.getElementById('all-recipes-section');
let mealDetailsSection = document.getElementById('meal-details');

let allArea = document.getElementById('all-area');
let categoryGrid = document.getElementById('categories-grid');

let allRecipesSection = document.getElementById('all-recipes-section');
let recipesGrid = document.getElementById('recipes-grid');
let recipeCard = document.getElementById('recipe-card');
let recipeImage = document.getElementById('recipe-image');
let recipeCategory = document.getElementById('recipe-category');
let recipeArea = document.getElementById('recipe-area');
let recipeName = document.getElementById('recipe-name');
let recipeInstructions = document.getElementById('recipe-instructions');
let footerCategory = document.getElementById('footer-category');
let footerArea = document.getElementById('footer-area');

let searchInput = document.getElementById("search-input");
let searchTimeout;
let backToMealsBtn = document.getElementById("back-to-meals-btn");
let heroImage = document.getElementById("hero-image");
let instructionsContainer = document.getElementById("instructions-container");
let inputIngredient = document.getElementById("input-ingredient");
let heroName = document.getElementById("hero-name");
let heroArea = document.getElementById("hero-area");
let heroCategory = document.getElementById("hero-category");
let heroTag = document.getElementById("hero-tag");
let videoFrame = document.getElementById("Video");


let totalWeight = document.getElementById("total-weight");
let caloriesData = document.getElementById("calories-data");
let fatData = document.getElementById("fat-data");
let proteinData = document.getElementById("protein-data");
let carbsData = document.getElementById("carbs-data");
let fiberData = document.getElementById("fiber-data");
let sugarData = document.getElementById("sugar-data");

let logMealBtn = document.getElementById("log-meal-btn");
let productsGrid = document.getElementById("products-grid"); 

let productCategoryBtns = document.querySelectorAll(".product-category-btn");
let searchProductInput = document.getElementById("product-search-input");
let searchProductBtn = document.getElementById('search-product-btn');


let barcodeInput = document.getElementById('barcode-input');
let barcodeBtn = document.getElementById('lookup-barcode-btn');

let modal = document.getElementById('product-modal');
let modalContent = document.getElementById('modal-content');
let closeModal = document.getElementById('close-modal');


let caloriesLog = document.getElementById("Calories");
let proteinLog = document.getElementById("Protein");
let carbsLog = document.getElementById("Carbs");
let fatLog = document.getElementById("Fat");

let clearBtn = document.getElementById('clear-foodlog'); 

let sectionsMap = {
  meals: [
    "search-filters-section",
    "meal-categories-section",
    "all-recipes-section",
    
  ],
  products: ["products-section"],
  foodlog: ["foodlog-section"]
};
let meal = null;

for (let i = 0; i < navLinks.length; i++) {
  navLinks[i].addEventListener("click", function (eInfo) {
    eInfo.preventDefault();
    let target = this.dataset.target;
    if (target === 'foodlog') {
        renderFoodLog();
      }

    for (let j = 0; j < sections.length; j++) {
      sections[j].classList.add("hidden");
    }

    let activeSections = sectionsMap[target];
    for (let k = 0; k < activeSections.length; k++) {
      let section = document.getElementById(activeSections[k]);
      if (section) {
        section.classList.remove("hidden");
      }
    }

      for (let k = 0; k < navLinks.length; k++) {
        if (
          navLinks[k].classList.contains('bg-emerald-50') ||
          navLinks[k].classList.contains('text-emerald-700')
        ) {
          navLinks[k].classList.remove('bg-emerald-50', 'text-emerald-700');
          navLinks[k].classList.add('text-slate-300');
        }
      }


      if (!this.classList.contains('bg-emerald-50')) {
        this.classList.add('bg-emerald-50', 'text-emerald-700');
        this.classList.remove('text-slate-300');
      }
  });
}




function searchMeals(query = "chicken") {
  let catrona = "";

  fetch(`https://nutriplan-api.vercel.app/api/meals/search?q=${query}&page=1&limit=25`)
    .then(res => res.json())
    .then(data => {
      for (let i = 0; i < data.results.length; i++) {
        catrona += `
      <div
              id="recipe-card" 
              class="recipe-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group"
              data-meal-id=${data.results[i].id}
            >
              <div class="relative h-48 overflow-hidden">
                <img
                id="recipe-image"
                  class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  src="${data.results[i].thumbnail}"
                  alt="Teriyaki Chicken Casserole"
                  loading="lazy"
                />
                <div class="absolute bottom-3 left-3 flex gap-2">
                  <span
                  id="recipe-category"
                    class="px-2 py-1 bg-white/90 backdrop-blur-sm text-xs font-semibold rounded-full text-gray-700"
                  >
                    ${data.results[i].category}
                  </span>
                  <span
                  id="recipe-area"
                    class="px-2 py-1 bg-emerald-500 text-xs font-semibold rounded-full text-white"
                  >
                    ${data.results[i].area}
                  </span>
                </div>
              </div>
              <div class="p-4">
                <h3
                id="recipe-name"
                  class="text-base font-bold text-gray-900 mb-1 group-hover:text-emerald-600 transition-colors line-clamp-1"
                >
                  ${data.results[i].name}
                </h3>
                <p id="recipe-instructions" class="text-xs text-gray-600 mb-3 line-clamp-2">
                  ${data.results[i].instructions}
                </p>
                <div class="flex items-center justify-between text-xs">
                  <span id="footer-category" class="font-semibold text-gray-900">
                    <i class="fa-solid fa-utensils text-emerald-600 mr-1"></i>
                    ${data.results[i].category}
                  </span>
                  <span id="footer-area" class="font-semibold text-gray-500">
                    <i class="fa-solid fa-globe text-blue-500 mr-1"></i>
                    ${data.results[i].area}
                  </span>
                </div>
              </div>
            </div>`
      }

      recipesGrid.innerHTML = catrona;
    })
    .catch(err => console.error(err));
}

searchMeals(); 


function loadCategories() {
  fetch("https://nutriplan-api.vercel.app/api/meals/categories")
  .then(response => response.json())
  .then(data => {
    let box= '';
    for (let i = 0; i < data.results.length; i++) {
    box += `<div
              class="category-card bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl p-3 border border-emerald-200 hover:border-emerald-400 hover:shadow-md cursor-pointer transition-all group"
              data-category="${data.results[i].name}"
            >
              <div class="flex items-center gap-2.5">
                <div
                  class="text-white w-9 h-9 bg-gradient-to-br from-emerald-400 to-green-500 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform shadow-sm"
                >
                  <img src="${data.results[i].thumbnail}" alt="${data.results[i].name}" class="w-full h-full object-contain" />
                </div>
                <div>
                  <h3 class="text-sm font-bold text-gray-900">${data.results[i].name}</h3>
                </div>
              </div>
            </div>`
   }
    categoryGrid.innerHTML = box;
   
    console.log("this is data of categories", data.results.name);
  })
  .catch(error => {
    console.error("Error:", error);
  });
}
loadCategories();

categoryGrid.addEventListener("click", eInfo => {
  let card = eInfo.target.closest(".category-card");
  if (!card) return;

  searchMeals(card.dataset.category);
});


function loadAreas() {
  fetch("https://nutriplan-api.vercel.app/api/meals/areas")
  .then(response => response.json())
  .then(data => {
    let box= '';
    for (let i = 0; i < data.results.length; i++) {
      box += `
            <button
            data-search="${data.results[i].name}"
              class="px-4 py-2 bg-gray-100 text-gray-700 rounded-full font-medium text-sm whitespace-nowrap hover:bg-gray-200 transition-all"
            >
              ${data.results[i].name}
            </button>`
    }
    allArea.innerHTML = `<button
            data-search="All"
              class="px-4 py-2 bg-emerald-600 text-white rounded-full font-medium text-sm whitespace-nowrap hover:bg-emerald-700 transition-all"
            >
              All Recipes
            </button> ${box}`;

    console.log("this is data of areas", data.results);
  })
  .catch(error => {
    console.error("Error:", error);
  });
}
loadAreas();


allArea.addEventListener("click", eInfo => {
  let btn = eInfo.target.closest("button");
  if (!btn) return;

  if (btn.dataset.search) {
    searchMeals(btn.dataset.search);
  }
});


searchInput.addEventListener("input", function () {
  let query = this.value.trim();

  clearTimeout(searchTimeout);

  searchTimeout = setTimeout(() => {
    if (query.length === 0) {
      searchMeals(); 
    } else {
      searchMeals(query);
    }
  }, 400);
});


recipesGrid.addEventListener("click", function (eInfo) {
  let card = eInfo.target.closest(".recipe-card");
  if (!card) return;

  let mealId = card.dataset.mealId;

  searchFiltersSection.classList.add("hidden");
  allMealsSection.classList.add("hidden");
  mealCategoriesSection.classList.add("hidden");
  mealDetailsSection.classList.remove("hidden");



  getMealDetails(mealId);
});

function getMealDetails(mealId) {
  fetch(`https://nutriplan-api.vercel.app/api/meals/${mealId}`)
    .then(res => res.json())
    .then(data => {
        let meal = data.result;

        heroImage.src = meal.thumbnail;
        heroName.textContent = meal.name;
        heroCategory.textContent = meal.category;
        heroArea.textContent = meal.area;
        heroTag.textContent = meal.tags;
        Ingredients(meal.ingredients);
        Instructions(meal.instructions);
        
        if (meal.youtube) {
              let videoId = meal.youtube.split("v=")[1];
              videoFrame.src = `https://www.youtube.com/embed/${videoId}`;
            }
    sendToNutritionAPI(meal);
    });
}

function Ingredients(ingredients) {
  let cartona = "";

  for (let i = 0; i < ingredients.length; i++) {
    cartona += `
      <div
        class="flex items-center gap-3 p-3 bg-gray-50 rounded-xl hover:bg-emerald-50 transition-colors"
      >
        <input
          type="checkbox"
          class="ingredient-checkbox w-5 h-5 text-emerald-600 rounded border-gray-300"
        />
        <span class="text-gray-700">
          <span class="font-medium text-gray-900">
            ${ingredients[i].measure}
          </span>
          ${ingredients[i].ingredient}
        </span>
      </div>
    `;
  }
  inputIngredient.innerHTML = cartona;
}

function Instructions(instructions) {
  let cartona = "";

  for (let index = 0; index < instructions.length; index++) {
    let step = instructions[index];

    cartona += `
      <div class="flex gap-4 p-4 rounded-xl hover:bg-gray-50 transition-colors">
        <div
          class="w-10 h-10 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold shrink-0"
        >
          ${index + 1}
        </div>
        <p class="text-gray-700 leading-relaxed pt-2">
          ${step}
        </p>
      </div>
    `;
  }

  instructionsContainer.innerHTML = cartona;
}


backToMealsBtn.addEventListener("click", () => {
  searchFiltersSection.classList.remove("hidden");
  allMealsSection.classList.remove("hidden");
  mealCategoriesSection.classList.remove("hidden");
  mealDetailsSection.classList.add("hidden");
});


async function sendToNutritionAPI(meal) {
  let ingredientsArray = [];

  for (let i = 0; i < meal.ingredients.length; i++) {
    if (meal.ingredients[i].ingredient && meal.ingredients[i].measure) {
      ingredientsArray.push(
        `${meal.ingredients[i].measure} ${meal.ingredients[i].ingredient}`
      );
    }
  }
  let bodyData = {
    recipeName: meal.name,
    ingredients: ingredientsArray
  };

  console.log("Request Body:", bodyData); 

  fetch("https://nutriplan-api.vercel.app/api/nutrition/analyze", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": "mlMRewFQhoIYBXwXwL4pfZ9L7UGgPCe923IOX9bA"
    },
    body: JSON.stringify(bodyData)
  })
  .then(res => res.json())
  .then(data => {
      let Data = data.data;
      console.log("Nutrition Result:", Data);
      totalWeight.textContent = Data.totalWeight;
      caloriesData.textContent = "Total: " + Data.totals.calories + " cal";
      fatData.textContent = Data.totals.fat + " g";
      proteinData.textContent = Data.totals.protein + " g";
      carbsData.textContent = Data.totals.carbs + " g";
      fiberData.textContent = Data.totals.fiber + " g";
      sugarData.textContent = Data.totals.sugar + " g";

      logMealBtn.addEventListener("click", () => {

          try {
    Swal.fire({
      width: '600px',
      padding: '0',
      showConfirmButton: true,
      confirmButtonText: '<i class="fa-solid fa-plus mr-2"></i> Log This Meal',
      confirmButtonColor: '#059669',
      showCloseButton: true,
      showCancelButton: true,
      cancelButtonText: 'Close',
      customClass: {
        popup: 'rounded-3xl overflow-hidden',
        confirmButton: 'px-6 py-3 rounded-xl font-bold',
        cancelButton: 'px-6 py-3 rounded-xl font-bold'
      },

      html: `
        <div class="p-6 text-left">
          <h2 class="text-2xl font-bold mb-4">${meal.name}</h2>

          <div class="bg-emerald-50 rounded-2xl p-4 mb-6">
            <p class="text-center text-4xl font-bold">
              ${Data.totals.calories }
            </p>
            <p class="text-center text-sm text-gray-500">Calories</p>

            <div class="grid grid-cols-4 gap-3 text-center mt-6">
              <div>
                <p class="font-bold text-emerald-600">${Data.totals.protein}g</p>
                <p class="text-xs text-gray-500">Protein</p>
              </div>
              <div>
                <p class="font-bold text-blue-600">${Data.totals.carbs}g</p>
                <p class="text-xs text-gray-500">Carbs</p>
              </div>
              <div>
                <p class="font-bold text-purple-600">${Data.totals.fat}g</p>
                <p class="text-xs text-gray-500">Fat</p>
              </div>
              <div>
                <p class="font-bold text-orange-600">${Data.totals.sugar}g</p>
                <p class="text-xs text-gray-500">Sugar</p>
              </div>
            </div>
          </div>
        </div>
      `
    }).then(result => {
      if (result.isConfirmed) {
          saveMealToLog({
            meal,
            nutrition: Data
          });
        }
          Swal.fire({
              icon: 'success',
              title: 'Added Successfully',
              text: 'This meal added successfully',
              confirmButtonColor: '#059669',
              timer: 2000,
              showConfirmButton: false
            });
    });

  } catch (err) {
    Swal.fire('Error', 'Failed to analyze meal', 'error');
    console.error(err);
  }
      });
    })
    .catch(err => console.error(err));
}


function searchProducts(query = "") {
  let catrona = "";
  fetch(`https://nutriplan-api.vercel.app/api/products/search?q=${query}&page=1&limit=24`)
    .then(res => res.json())
    .then(data => {
      console.log(data.results);
      for (let i = 0; i < data.results.length; i++) {
            catrona += `
            <div
                class="product-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group"
                data-barcode="${data.results[i].barcode}"
              >
                <div
                  class="relative h-40 bg-gray-100 flex items-center justify-center overflow-hidden"
                >
                  <img
                    class="w-full h-full object-contain group-hover:scale-110 transition-transform duration-300"
                    src="${data.results[i].image}"
                    alt="Product Name"
                    loading="lazy"
                  />

                  <!-- Nutri-Score Badge -->
                  <div
                    class="absolute top-2 left-2 bg-green-500 text-white text-xs font-bold px-2 py-1 rounded uppercase"
                  >
                    $Nutri-Score ${ data.results[i].nutritionGrade }
                  </div>

                  <!-- NOVA Badge -->
                  <div
                    class="absolute top-2 right-2 bg-lime-500 text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center"
                    title="NOVA 2"
                  >
                    ${data.results[i].novaGroup}
                  </div>
                </div>

                <div class="p-4">
                  <p
                    class="text-xs text-emerald-600 font-semibold mb-1 truncate"
                  >
                    ${data.results[i].brand}
                  </p>
                  <h3
                    class="font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-emerald-600 transition-colors"
                  >
                    ${data.results[i].name}
                  </h3>

                  <div
                    class="flex items-center gap-3 text-xs text-gray-500 mb-3"
                  >
                    <span
                      ><i class="fa-solid fa-weight-scale mr-1"></i>250g</span
                    >
                    <span
                      ><i class="fa-solid fa-fire mr-1"></i>350 kcal/100g</span
                    >
                  </div>

                  <!-- Mini Nutrition -->
                  <div class="grid grid-cols-4 gap-1 text-center">
                    <div class="bg-emerald-50 rounded p-1.5">
                      <p class="text-xs font-bold text-emerald-700">${data.results[i].nutrients.protein}g</p>
                      <p class="text-[10px] text-gray-500">Protein</p>
                    </div>
                    <div class="bg-blue-50 rounded p-1.5">
                      <p class="text-xs font-bold text-blue-700">${data.results[i].nutrients.carbs}g</p>
                      <p class="text-[10px] text-gray-500">Carbs</p>
                    </div>
                    <div class="bg-purple-50 rounded p-1.5">
                      <p class="text-xs font-bold text-purple-700">${data.results[i].nutrients.fat}g</p>
                      <p class="text-[10px] text-gray-500">Fat</p>
                    </div>
                    <div class="bg-orange-50 rounded p-1.5">
                      <p class="text-xs font-bold text-orange-700">${data.results[i].nutrients.sugar}g</p>
                      <p class="text-[10px] text-gray-500">Sugar</p>
                    </div>
                  </div>
                </div>
              </div>
            `;
      }
      productsGrid.innerHTML = catrona;
    })
    .catch(err => console.error(err));
}



for (let i = 0; i < productCategoryBtns.length; i++) {
  productCategoryBtns[i].addEventListener('click', function() {
    let category = this.getAttribute('data-category');
    searchProducts(category);
    console.log("Searching for:", category); 
  });
}


searchProductBtn.addEventListener('click', function() {
    let query = searchProductInput.value.trim();
    if (query !== "") {
        searchProducts(query);
    } else {
        alert("Please enter a product name to search!");
    }
});

function getProductByBarcode(barcode) {
  fetch(`https://nutriplan-api.vercel.app/api/products/barcode/${barcode}`)
    .then(res => res.json())
    .then(data => {
        let product = data.result;
        let catrona = `
            <div class="product-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group"
                  data-barcode="${product.barcode}">
                <div class="relative h-40 bg-gray-100 flex items-center justify-center overflow-hidden">
                  <img class="w-full h-full object-contain group-hover:scale-110 transition-transform duration-300"
                        src="${product.image}" alt="${product.name}" loading="lazy" />
                  <div class="absolute top-2 left-2 bg-green-500 text-white text-xs font-bold px-2 py-1 rounded uppercase">
                    Nutri-Score ${product.nutritionGrade}
                  </div>
                  <div class="absolute top-2 right-2 bg-lime-500 text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center">
                    ${product.novaGroup}
                  </div>
                </div>
                <div class="p-4">
                  <p class="text-xs text-emerald-600 font-semibold mb-1 truncate">${product.brand}</p>
                  <h3 class="font-bold text-gray-900 mb-2 line-clamp-2">${product.name}</h3>
                  <div class="grid grid-cols-4 gap-1 text-center">
                    <div class="bg-emerald-50 rounded p-1.5">
                      <p class="text-xs font-bold text-emerald-700">${product.nutrients.protein}g</p>
                      <p class="text-[10px] text-gray-500">Protein</p>
                    </div>
                    <div class="bg-blue-50 rounded p-1.5">
                      <p class="text-xs font-bold text-blue-700">${product.nutrients.carbs}g</p>
                      <p class="text-[10px] text-gray-500">Carbs</p>
                    </div>
                    <div class="bg-purple-50 rounded p-1.5">
                      <p class="text-xs font-bold text-purple-700">${product.nutrients.fat}g</p>
                      <p class="text-[10px] text-gray-500">Fat</p>
                    </div>
                    <div class="bg-orange-50 rounded p-1.5">
                      <p class="text-xs font-bold text-orange-700">${product.nutrients.sugar}g</p>
                      <p class="text-[10px] text-gray-500">Sugar</p>
                    </div>
                  </div>
                </div>
            </div>`;
        
        productsGrid.innerHTML = catrona;
    })
    .catch(err => {
      console.error(err);
      
    });
}

if (barcodeBtn) {
    barcodeBtn.addEventListener('click', function() {
        let barcodeValue = barcodeInput.value.trim();
        if (barcodeValue !== "") {
            getProductByBarcode(barcodeValue);
        } else {
            alert("Please enter a barcode number");
        }
    });
}

productsGrid.addEventListener('click', function(eInfo) {
  
    let card = eInfo.target.closest('.product-card');
    if (card) {
        let barcode = card.getAttribute('data-barcode');
        openProductDetails(barcode);
    }
});


function openProductDetails(barcode) {
    Swal.showLoading();
    fetch(`https://nutriplan-api.vercel.app/api/products/barcode/${barcode}`)
        .then(res => res.json())
        .then(data => {
            let product = data.result;
            if (!product) {
                Swal.fire("Error", "Product not found!", "error");
                return;
            }
            Swal.fire({
                width: '600px',
                padding: '0',
                showConfirmButton: true,
                confirmButtonText: '<i class="fa-solid fa-plus mr-2"></i> Log This Food',
                confirmButtonColor: '#059669',
                showCloseButton: true,
                showCancelButton: true,
                cancelButtonText: 'Close',
                customClass: {
                    container: 'my-swal-container',
                    popup: 'rounded-3xl overflow-hidden',
                    confirmButton: 'px-6 py-3 rounded-xl font-bold',
                    cancelButton: 'px-6 py-3 rounded-xl font-bold'
                },

                html: `
                    <div class="text-left p-6">
                        <div class="flex items-center gap-4 mb-6">
                            <img src="${product.image}" class="w-10 h-10 object-contain rounded-lg" />
                            <div>
                                <h2 class="text-2xl font-bold text-gray-900">${product.name}</h2>
                                <p class="text-gray-500">${product.brand}</p>
                                <div class="mt-2 inline-flex items-center gap-2 bg-emerald-50 text-emerald-700 px-3 py-1 rounded-lg border border-emerald-100">
                                  <span class="bg-emerald-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded">A</span>
                                  <span class="text-xs font-bold uppercase">Nutri-Score ${product.nutriscore}</span>
                                </div>
                            </div>
                        </div>

                        <div class="bg-emerald-50/50 rounded-2xl p-4 mb-6 border border-emerald-100">
                            <div class="flex items-center gap-2 mb-4 text-left">
                                <i class="fa-solid fa-circle-dot text-emerald-600"></i>
                                <h3 class="font-bold text-gray-800">Nutrition Facts <span class="text-gray-400 font-normal text-sm">(per 100g)</span></h3>
                            </div>
                            
                            <div class="text-center mb-6">
                                <p class="text-4xl font-bold text-gray-900">${product.nutrients.calories}</p>
                                <p class="text-gray-500 text-sm italic">Calories</p>
                            </div>

                            <div class="grid grid-cols-4 gap-2 text-center">
                                <div><p class="text-emerald-600 font-bold">${product.nutrients.protein}g</p><p class="text-[10px] text-gray-500">Protein</p></div>
                                <div><p class="text-blue-600 font-bold">${product.nutrients.carbs}g</p><p class="text-[10px] text-gray-500">Carbs</p></div>
                                <div><p class="text-purple-600 font-bold">${product.nutrients.fat}g</p><p class="text-[10px] text-gray-500">Fat</p></div>
                                <div><p class="text-orange-600 font-bold">${product.nutrients.sugar}g</p><p class="text-[10px] text-gray-500">Sugar</p></div>
                            </div>
                        </div>

                        <div class="text-left">
                            <h4 class="font-bold text-gray-800 mb-2"><i class="fa-solid fa-list mr-2 text-gray-400"></i>Ingredients</h4>
                            <p class="text-sm text-gray-600 bg-gray-50 p-3 rounded-xl border border-gray-100 leading-relaxed">
                                ${product.ingredients || 'Ingredients details not available.'}
                            </p>
                        </div>
                    </div>
                `
            }).then((result) => {

                if (result.isConfirmed) {
                    saveProductToLog(product);
                }
            });
        })
        .catch(err => {
            console.error(err);
            Swal.fire("Error", "Something went wrong!", "error");
        });
}

function saveProductToLog(product) {

    let loggedFoods = JSON.parse(localStorage.getItem('myLoggedFoods')) || [];

    loggedFoods.push({
        barcode: product.barcode,
        name: product.name,
        brand: product.brand,
        image: product.image,
        nutrients: product.nutrients, 
        
    });

    localStorage.setItem('myLoggedFoods', JSON.stringify(loggedFoods));
      Swal.fire({
        icon: 'success',
        title: 'Success!',
        text: `${product.name} added successfully to your log`,
        showConfirmButton: false, 
        timer: 2000, 
        timerProgressBar: true, 
        customClass: {
            popup: 'rounded-2xl'
        }
    });
    
    console.log("Current Log:", loggedFoods);
}
function saveMealToLog(mealData) {
  
  let meals = JSON.parse(localStorage.getItem("loggedMeals")) || [];

  meals.push({
    id: Date.now(), 
    name: mealData.meal.name,
    ingredients: mealData.meal.ingredients,
    nutrition: mealData.nutrition,
    createdAt: new Date().toISOString()
  });

  localStorage.setItem("loggedMeals", JSON.stringify(meals));
}

function normalizeFoodItem(item, type) {
  if (type === 'meal') {
    return {
      id: item.id, 
      type: 'meal', 
      title: item.name,
      subtitle: '1 serving • Recipe',
      time: new Date(item.createdAt || Date.now()).toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit'
      }),
      calories: Math.round(item.nutrition.totals.calories),
      protein: Math.round(item.nutrition.totals.protein),
      carbs: Math.round(item.nutrition.totals.carbs),
      fat: Math.round(item.nutrition.totals.fat),
      image: item.image || 'assets/meal-placeholder.png'
    };
  }

  if (type === 'product') {
    return {
      id: item.barcode, 
      type: 'product',
      title: item.name,
      subtitle: item.brand || 'Product',
      time: '',
      calories: Math.round(item.nutrients?.energy_kcal || 0),
      protein: Math.round(item.nutrients?.proteins || 0),
      carbs: Math.round(item.nutrients?.carbohydrates || 0),
      fat: Math.round(item.nutrients?.fat || 0),
      image: item.image
    };
  }
}

function calculateDailyTotals() {
  let products = JSON.parse(localStorage.getItem('myLoggedFoods')) || [];
  let meals = JSON.parse(localStorage.getItem('loggedMeals')) || [];

  let totals = {
    calories: 0,
    protein: 0,
    carbs: 0,
    fat: 0
  };

  for (let i = 0; i < meals.length; i++) {
    let item = meals[i];

    if (item.nutrition && item.nutrition.totals) {
      totals.calories += item.nutrition.totals.calories || 0;
      totals.protein += item.nutrition.totals.protein || 0;
      totals.carbs += item.nutrition.totals.carbs || 0;
      totals.fat += item.nutrition.totals.fat || 0;
    }
  }

  for (let j = 0; j < products.length; j++) {
    let item = products[j];

    if (item.nutrients) {
      totals.calories += item.nutrients.energy_kcal || 0;
      totals.protein += item.nutrients.proteins || 0;
      totals.carbs += item.nutrients.carbohydrates || 0;
      totals.fat += item.nutrients.fat || 0;
    }
  }

  return {
    calories: Math.round(totals.calories),
    protein: Math.round(totals.protein),
    carbs: Math.round(totals.carbs),
    fat: Math.round(totals.fat)
  };
}

function renderFoodItem(food) {
 

  return `

    <div class="flex items-center justify-between bg-white rounded-2xl p-4 shadow-sm">

      <div class="flex items-center gap-4">
        <img src="${food.image}" class="w-14 h-14 rounded-full object-cover">

        <div>
          <h3 class="font-semibold text-gray-900">${food.title}</h3>
          <p class="text-sm text-gray-500">${food.subtitle}</p>
          <p class="text-xs text-gray-400">${food.time}</p>
        </div>
      </div>

      <div class="flex items-center gap-6 text-sm">

        <div class="text-right">
          <p class="text-emerald-600 font-bold text-lg">${food.calories}</p>
          <p class="text-xs text-gray-400">kcal</p>
        </div>

        <div class="bg-blue-50 text-blue-700 px-3 py-1 rounded-lg">
          ${food.protein}g P
        </div>

        <div class="bg-yellow-50 text-yellow-700 px-3 py-1 rounded-lg">
          ${food.carbs}g C
        </div>

        <div class="bg-purple-50 text-purple-700 px-3 py-1 rounded-lg">
          ${food.fat}g F
        </div>

        <button onclick="deleteSingleItem('${food.id}', '${food.type}')" class="text-gray-400 hover:text-red-500">
          <i class="fa-solid fa-trash"></i>
        </button>

      </div>
    </div>
  `
  
  ;
}
function renderFoodLog() {
  let container = document.getElementById('logged-items-list');
  container.innerHTML = '';

  let products = JSON.parse(localStorage.getItem('myLoggedFoods')) || [];
  let meals = JSON.parse(localStorage.getItem('loggedMeals')) || [];

  let allItems = [];

let totalCal = 0, totalProt = 0, totalCarb = 0, totalFat = 0;

  for (let i = 0; i < meals.length; i++) {
    let normalized = normalizeFoodItem(meals[i], 'meal');
    container.innerHTML += renderFoodItem(normalized);
    
    totalCal += normalized.calories;
    totalProt += normalized.protein;
    totalCarb += normalized.carbs;
    totalFat += normalized.fat;
  }


  for (let j = 0; j < products.length; j++) {
    let normalized = normalizeFoodItem(products[j], 'product');
    container.innerHTML += renderFoodItem(normalized);
    
    totalCal += normalized.calories;
    totalProt += normalized.protein;
    totalCarb += normalized.carbs;
    totalFat += normalized.fat;
  }

  for (let i = 0; i < allItems.length; i++) {
    container.innerHTML += renderFoodItem(allItems[i]);
  }

  updateSummaryDisplay(totalCal, totalProt, totalCarb, totalFat);
}

function updateSummaryDisplay(cal, prot, carb, fat) {
    let caloriesLog = document.getElementById("Calories");
    let proteinLog = document.getElementById("Protein");
    let carbsLog = document.getElementById("Carbs");
    let fatLog = document.getElementById("Fat");

    if(caloriesLog) caloriesLog.innerText = cal + '/ 2000 kcal';
    if(proteinLog) proteinLog.innerText = prot + '/ 50 g';
    if(carbsLog) carbsLog.innerText = carb + '/ 250 g';
    if(fatLog) fatLog.innerText = fat + '/ 65 g';
}


window.deleteSingleItem = function(id, type) {
    Swal.fire({
        title: 'Delete this item?',
        text: "Are you sure you want to remove this from your log?",
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#ef4444',
        confirmButtonText: 'Yes, delete it!'
    }).then((result) => {
        if (result.isConfirmed) {
            if (type === 'meal') {
                let meals = JSON.parse(localStorage.getItem('loggedMeals')) || [];
                let newMeals = [];
                for (let i = 0; i < meals.length; i++) {
                    if (meals[i].id.toString() !== id.toString()) {
                        newMeals.push(meals[i]);
                    }
                }
                localStorage.setItem('loggedMeals', JSON.stringify(newMeals));
            } else {
                let products = JSON.parse(localStorage.getItem('myLoggedFoods')) || [];
                let newProducts = [];
                for (let i = 0; i < products.length; i++) {
                    if (products[i].barcode.toString() !== id.toString()) {
                        newProducts.push(products[i]);
                    }
                }
                localStorage.setItem('myLoggedFoods', JSON.stringify(newProducts));
            }

            renderFoodLog();
            
            Swal.fire('Deleted!', 'Item has been removed.', 'success');
        }
    });
}

clearBtn.addEventListener('click', function() { 
  Swal.fire({
        title: 'Are you sure?',
        text: "You are sure to delete all logged foods?",
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#10b981', 
        cancelButtonColor: '#ef4444', 
        confirmButtonText: 'Yes, delete it!',
        cancelButtonText: 'No, cancel'
    }).then((result) => {

        if (result.isConfirmed) {
            
            localStorage.removeItem('myLoggedFoods');
            localStorage.removeItem('loggedMeals');
            renderFoodLog();
            Swal.fire(
                'Deleted!',
                'Your food log has been cleared successfully.',
                'success'
            );
        }
    });
});