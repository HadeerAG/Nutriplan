import { meal } from "./meaddb.js";

const AllNavLinks = document.querySelectorAll("nav li a")
const AllSections = document.querySelectorAll("#main-content section")

AllNavLinks.forEach((link)=>{
    link.addEventListener("click",function(){
        AllSections.forEach((sec)=>{
            sec.classList.add("hidden")
        })

        // document.getElementById(link.getAttribute("data-section")).classList.remove("hidden")
          AllNavLinks.forEach(a=>{
            a.classList.remove("bg-emerald-50","text-emerald-700")
            a.classList.add("text-gray-600","hover:bg-gray-50") 
        })

        link.classList.add("bg-emerald-50","text-emerald-700")
        link.classList.remove("text-gray-600","hover:bg-gray-50")

        
    })

})

/* Meals & Recipes Section */


const MealSection = document.getElementById("meal-categories-section")

getCategorie()



const mealRecipeSec1 = document.getElementById("search-filters-section")
const mealRecipeSec2 = document.getElementById("meal-categories-section")
const mealRecipeSec3 = document.getElementById("all-recipes-section")

function mainpage(){
    mealRecipeSec1.classList.remove("hidden")
    mealRecipeSec2.classList.remove("hidden")
    mealRecipeSec3.classList.remove("hidden")
}

document.getElementById("grid-view-btn").addEventListener("click",()=>{
  document.getElementById("recipes-grid").classList.remove("grid-cols-2", "gap-4")
  document.getElementById("recipes-grid").classList.add("grid-cols-4", "gap-5")
  document.getElementById("grid-view-btn").classList.add("bg-white", "shadow-sm")
  document.getElementById("list-view-btn").classList.remove("bg-white", "shadow-sm")
})

document.getElementById("list-view-btn").addEventListener("click",()=>{
  document.getElementById("recipes-grid").classList.remove("grid-cols-4", "gap-5") 
  document.getElementById("recipes-grid").classList.add("grid-cols-2", "gap-4")
  document.getElementById("list-view-btn").classList.add("bg-white", "shadow-sm")
  document.getElementById("grid-view-btn").classList.remove("bg-white", "shadow-sm")
})



async function searchMeals(query) {
  // if (!query) return 
  console.log("search value with", query);
  const url = `https://nutriplan-api.vercel.app/api/meals/search?q=${encodeURIComponent(query)}&page=1&limit=25`

  const res = await fetch(url)
  const data = await res.json()

  console.log("Search Results:", data.results)

  displayFilteredMeals(data.results) 
}


async function getFoodArea() {
    fetch("https://nutriplan-api.vercel.app/api/meals/areas").then((res)=>{
        return res.json()
    }).then((response)=>{
       const foodArea = response.results
       const area = foodArea.name 
        console.log(response.results)
        
         const container = document.getElementById("search-filters-section")

    container.innerHTML = `
              <div class="mb-6">
            <div class="relative w-full">
              <i
                class="fa-solid fa-search absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
              ></i>
              <input
                id="search-input"
                type="text"
                placeholder="Search recipes by name, ingredient, or cuisine..."
                class="w-full pl-12 pr-4 py-3.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all text-sm"
              />
            </div>
          </div>
      <div id="area-Section" 
        class="flex items-center gap-3 overflow-x-auto pb-2">
      <button
              class="px-4 py-2 bg-emerald-600 text-white rounded-full font-medium text-sm whitespace-nowrap hover:bg-emerald-700 transition-all"
            >
              All Recipes
            </button>
        </div>
    `

    const areaSection = document.getElementById("area-Section")

    
    const limit = Math.min(foodArea.length, 10)

    for (let i = 0; i < limit; i++) {
      areaSection.innerHTML += `
        <button
          class="px-3 py-2 bg-gray-100 text-gray-700 rounded-full font-medium text-sm whitespace-nowrap hover:bg-gray-200 transition-all"
          data-area="${foodArea[i].name}"
        >
          ${foodArea[i].name}
        </button>
      `
    }


  const searchInput = document.getElementById("search-input");

  searchInput.addEventListener("input", () => {
    const query = searchInput.value.trim();
    if (query.length > 2) { 
      searchMeals(query);
    }
  });


    const allFilterBtns = document.querySelectorAll("#search-filters-section button")

    allFilterBtns.forEach((btn) => {
  btn.classList.add("bg-gray-100", "text-gray-700","hover:bg-gray-200")
  btn.classList.remove("text-white","hover:bg-emerald-700")

  btn.addEventListener("click", () => {
    
    
    allFilterBtns.forEach((b) => {
      b.classList.remove("bg-emerald-600", "text-white")
      b.classList.add("bg-gray-100", "text-gray-700")
    })

    
    btn.classList.add("bg-emerald-600", "text-white","hover:bg-emerald-700")
    btn.classList.remove("bg-gray-100", "text-gray-700","hover:bg-gray-200")
    
    const selectedArea = btn.dataset.area
    filterMealsByArea(selectedArea)

  
  })
})

    })

  }

getFoodArea()


async function filterMealsByArea(area) {
  let url = `https://nutriplan-api.vercel.app/api/meals/filter?area=${area}&page=1&limit=25`
  if (area !== "all") {
    url += `?area=${area}`
  }

  const res = await fetch(url)
  const data = await res.json()

  console.log("Filtered Meals:", data.results)


  displayFilteredMeals(data.results)
}

function displayFilteredMeals(meals) {
  const mealsContainer = document.getElementById("recipes-grid")
  mealsContainer.innerHTML = ""

  meals.forEach((meal) => {
    mealsContainer.innerHTML += `
<!-- Recipes will be loaded here by JavaScript -->
             <div
              class="recipe-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group"
              data-meal-id="52772"
            >
              <div class="relative h-48 overflow-hidden">
                <img
                  class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  src="${meal.thumbnail}"
                  alt="${meal.name}"
                  loading="lazy"
                />
                <div class="absolute bottom-3 left-3 flex gap-2">
                  <span
                    class="px-2 py-1 bg-white/90 backdrop-blur-sm text-xs font-semibold rounded-full text-gray-700"
                  >
                    ${meal.category}
                  </span>
                  <span
                    class="px-2 py-1 bg-emerald-500 text-xs font-semibold rounded-full text-white"
                  >
                    ${meal.area}
                  </span>
                </div>
              </div>
              <div class="p-4">
                <h3
                  class="text-base font-bold text-gray-900 mb-1 group-hover:text-emerald-600 transition-colors line-clamp-1"
                >
                  ${meal.name}
                </h3>
                <p class="text-xs text-gray-600 mb-3 line-clamp-2">
                  Delicious recipe to try!
                </p>
                <div class="flex items-center justify-between text-xs">
                  <span class="font-semibold text-gray-900">
                    <i class="fa-solid fa-utensils text-emerald-600 mr-1"></i>
                    ${meal.category}
                  </span>
                  <span class="font-semibold text-gray-500">
                    <i class="fa-solid fa-globe text-blue-500 mr-1"></i>
                    ${meal.area}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
    `
  })
}

async function filterMealsByCateg(categ) {
  let url = `https://nutriplan-api.vercel.app/api/meals/filter?category=${categ}&page=1&limit=25`
  if (categ !== "all") {
    url += `?categ=${categ}`
  }

  const res = await fetch(url)
  const data = await res.json()

  console.log("Filtered Meals:", data.results)


  displayFilteredCategMeals(data.results)
}

function displayFilteredCategMeals(mealCateg) {
  const mealsContainer = document.getElementById("recipes-grid")
  mealsContainer.innerHTML = ""

  mealCateg.forEach((meal) => {
    mealsContainer.innerHTML += `
<!-- Recipes will be loaded here by JavaScript -->
             <div
              class="recipe-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group"
              data-meal-id="${meal.id}"
            >
              <div class="relative h-48 overflow-hidden">
                <img
                  class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  src="${meal.thumbnail}"
                  alt="${meal.name}"
                  loading="lazy"
                />
                <div class="absolute bottom-3 left-3 flex gap-2">
                  <span
                    class="px-2 py-1 bg-white/90 backdrop-blur-sm text-xs font-semibold rounded-full text-gray-700"
                  >
                    ${meal.category}
                  </span>
                  <span
                    class="px-2 py-1 bg-emerald-500 text-xs font-semibold rounded-full text-white"
                  >
                    ${meal.area}
                  </span>
                </div>
              </div>
              <div class="p-4">
                <h3
                  class="text-base font-bold text-gray-900 mb-1 group-hover:text-emerald-600 transition-colors line-clamp-1"
                >
                  ${meal.name}
                </h3>
                <p class="text-xs text-gray-600 mb-3 line-clamp-2">
                  Delicious recipe to try!
                </p>
                <div class="flex items-center justify-between text-xs">
                  <span class="font-semibold text-gray-900">
                    <i class="fa-solid fa-utensils text-emerald-600 mr-1"></i>
                    ${meal.category}
                  </span>
                  <span class="font-semibold text-gray-500">
                    <i class="fa-solid fa-globe text-blue-500 mr-1"></i>
                    ${meal.area}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
    `
  })
}


const colorSchemes = [
  {
    bg: "from-emerald-50 to-teal-50",
    border: "border-emerald-200 hover:border-emerald-400",
    icon: "from-emerald-400 to-green-500"
  },
  {
    bg: "from-sky-50 to-blue-50",
    border: "border-blue-200 hover:border-sky-400",
    icon: "from-sky-400 to-blue-500"
  },
  {
    bg: "from-rose-50 to-pink-50",
    border: "border-rose-200 hover:border-rose-400",
    icon: "from-rose-400 to-pink-500"
  },
  {
    bg: "from-amber-50 to-yellow-50",
    border: "border-amber-200 hover:border-amber-400",
    icon: "from-amber-400 to-orange-500"
  }
];

const categoryIcons = {
  Beef: "fa-cow",
  Chicken: "fa-drumstick-bite",
  Seafood: "fa-shrimp",
  Dessert: "fa-ice-cream",
  Pasta: "fa-bowl-food",
  Breakfast: "fa-mug-hot",
  Vegetarian: "fa-leaf",
  Vegan: "fa-seedling",
  Miscellaneous: "fa-bowl-rice",
  Pork:"fa-bacon",
  Side:"fa-plate-wheat",
  Lamb:"fa-hotdog"
  
};



document.getElementById("Meal-Recipe").addEventListener("click",()=>{

mainpage()

})




async function getCategorie() {
    fetch("https://nutriplan-api.vercel.app/api/meals/categories").then((res)=>{
        return res.json()
    }).then((response)=>{
       const categories = response.results 
        console.log(response.results)
        for (let i = 1; i < 12; i++) {
            const colors = colorSchemes[i%colorSchemes.length];
            const iconClass = categoryIcons[categories[i].name] || "fa-utensils";
        document.getElementById("categories-grid").innerHTML +=`
        <div
              class="category-card bg-gradient-to-br ${colors.bg} rounded-xl p-3 border ${colors.border} hover:border-emerald-400 hover:shadow-md cursor-pointer transition-all group"
              data-category="${response.results[i].name}"
            >
              <div class="flex items-center gap-2.5">
                <div
                  class="text-white w-9 h-9 bg-gradient-to-br ${colors.icon} rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform shadow-sm"
                >
                  <i class="fa-solid ${iconClass}"></i>
                </div>
                <div>
                  <h3 class="text-sm font-bold text-gray-900">${response.results[i].name}</h3>
                </div>
              </div>
            </div>
        `}

    const categSection = document.getElementById("categories-grid")

    
    // const limit = Math.min(foodArea.length, 10)

    // for (let i = 0; i < 12; i++) {
    //   categSection.innerHTML += `
    //      <div
    //           class="category-card bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl p-3 border border-emerald-200 hover:border-emerald-400 hover:shadow-md cursor-pointer transition-all group"
    //           data-category=""
    //         >
    //           <div class="flex items-center gap-2.5">
    //             <div
    //               class="text-white w-9 h-9 bg-gradient-to-br from-emerald-400 to-green-500 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform shadow-sm"
    //             >
    //               <i class="fa-solid fa-drumstick-bite"></i>
    //             </div>
    //             <div>
    //               <h3 class="text-sm font-bold text-gray-900">Beef</h3>
    //             </div>
    //           </div>
    //         </div>
    //   `
    // }

        const allCategBtns = document.querySelectorAll("#categories-grid .category-card")

    allCategBtns.forEach((btn) => {
  

  btn.addEventListener("click", () => {
          
    const selectedCateg = btn.dataset.category
    filterMealsByCateg(selectedCateg)

  
  })
})

    })
}




let recipesIcons = []


async function getRecipes() {
    fetch("https://nutriplan-api.vercel.app/api/meals/random?count=25").then((res)=>{
        return res.json()
    }).then((response)=>{
        
        recipesIcons = response.results
        console.log(response.results)
        for (let i = 0; i < recipesIcons.length; i++) {
            // const colors = colorSchemes[i%colorSchemes.length];
            // const iconClass = categoryIcons[categories[i].name] || "fa-utensils";
        document.getElementById("recipes-grid").innerHTML +=`
        <div 
              class="recipe-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group"
              data-index="${i}"
              data-meal-id="${recipesIcons[i].id}"
            >
              <div class="relative h-48 overflow-hidden">
                <img
                  class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  src="${recipesIcons[i].thumbnail}"
                  alt="Teriyaki Chicken Casserole"
                  loading="lazy"
                />
                <div class="absolute bottom-3 left-3 flex gap-2">
                  <span
                    class="px-2 py-1 bg-white/90 backdrop-blur-sm text-xs font-semibold rounded-full text-gray-700"
                  >
                    ${recipesIcons[i].category}
                  </span>
                  <span
                    class="px-2 py-1 bg-emerald-500 text-xs font-semibold rounded-full text-white"
                  >
                    ${recipesIcons[i].area}
                  </span>
                </div>
              </div>
              <div class="p-4">
                <h3
                  class="text-base font-bold text-gray-900 mb-1 group-hover:text-emerald-600 transition-colors line-clamp-1"
                >
                  ${recipesIcons[i].name}
                </h3>
                <p class="text-xs text-gray-600 mb-3 line-clamp-2">
                  Delicious recipe to try!
                </p>
                <div class="flex items-center justify-between text-xs">
                  <span class="font-semibold text-gray-900">
                    <i class="fa-solid fa-utensils text-emerald-600 mr-1"></i>
                    ${recipesIcons[i].category}
                  </span>
                  <span class="font-semibold text-gray-500">
                    <i class="fa-solid fa-globe text-blue-500 mr-1"></i>
                    ${recipesIcons[i].area}
                  </span>
                </div>
              </div>
            </div>
        `}

        setTimeout(() => {
  document.querySelectorAll(".recipe-card").forEach(card => {
    card.addEventListener("click", function () {
      const mealId = this.dataset.mealId;

      displayMealRecipe(mealId);
      // showMealAlert(mealId)

      
    });
  });
}, 0);
        
    })
    

  
}

getRecipes()

document.getElementById("recipes-grid").addEventListener("click", async (e) => {
  const card = e.target.closest(".recipe-card");
  if (!card) return;

  const index = card.dataset.index;
  displayMealRecipe(index);
  // await displayNutrition(index);  // انتظر اكتمال عرض التغذية

  document.getElementById("meal-categories-section").classList.add("hidden");
  document.getElementById("search-filters-section").classList.add("hidden");
  document.getElementById("all-recipes-section").classList.add("hidden");
  document.getElementById("recipes-grid").classList.add("hidden");
});

// document.getElementById("recipes-grid").addEventListener("click", (e) => {
//   const card = e.target.closest(".recipe-card");
//   if (!card) return;

//   const index = card.dataset.index;
//   displayMealRecipe(index);
//   displayNutrition(index);
//   document.getElementById("meal-categories-section").classList.add("hidden")
//   document.getElementById("search-filters-section").classList.add("hidden")
//   document.getElementById("all-recipes-section").classList.add("hidden")
//   document.getElementById("recipes-grid").classList.add("hidden")
// });


async function analyzeMealFromRecipe(mealNutri) {
  if (!mealNutri?.ingredients?.length) return null;

  const ingredientsArray = mealNutri.ingredients.map(
    item => `${item.measure} ${item.ingredient}`
  );

  const res = await fetch(
    "https://nutriplan-api.vercel.app/api/nutrition/analyze",
    {
      method: "POST",
      headers: {
        "x-api-key": "R8rzmoOTTpdD3CH1WMl31uqgobBHXgXRL1iqZcEh",
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        title: mealNutri.name,        
        ingredients: ingredientsArray 
      })
    }
  );

  if (!res.ok) throw new Error("Nutrition analysis failed");

  const data = await res.json();
      displayNutritionData(data.data); 
  return data.data; 


}


document.getElementById("Product-Scanner").addEventListener("click",()=>{
  document.getElementById('products-section').classList.remove("hidden")
})

document.addEventListener("click", async (e) => {
  if (e.target.id !== "log-meal-btn") return;
  const mealId = e.target.dataset.mealId;
  showMealAlert(mealId);
});

async function searchByBarcode(barcode) {
  if (!barcode) {
    alert("يرجى إدخال رقم الباركود");
    return null;
  }

  try {
    const res = await fetch(
      `https://nutriplan-api.vercel.app/api/products/barcode/${barcode}`
    );

    if (!res.ok) throw new Error("Product not found");

    const data = await res.json();
    console.log("Barcode Result:", data);

    return data.result || data.data || data;
  } catch (err) {
    console.error("Barcode search error:", err);
    alert("لم يتم العثور على المنتج");
    return null;
  }
}

async function searchProducts(query, page = 1, limit = 24) {
  if (!query) return [];

  try {
    const res = await fetch(
      `https://nutriplan-api.vercel.app/api/products/search?q=${encodeURIComponent(query)}&page=${page}&limit=${limit}`
    );

    if (!res.ok) {
      throw new Error("Failed to fetch products");
    }

    const data = await res.json();

    console.log("Product Search Results:", data);

    return data.results || [];

  } catch (error) {
    console.error("Search error:", error);
    return [];
  }
}

document.getElementById("search-product-btn").addEventListener("click", async () => {
  const query = document.getElementById("product-search-input").value.trim();

  const products = await searchProducts(query);

  renderProducts(products); 
});

document.getElementById("lookup-barcode-btn").addEventListener("click", async () => {
  const barcode = document.getElementById("barcode-input").value.trim();

  const product = await searchByBarcode(barcode);
  if (!product) return;

  renderProducts([product]); 
});

function renderProducts(products) {
  const grid = document.getElementById("products-grid");
  const countElem = document.getElementById("products-count");

  countElem.textContent = `${products.length} product found`;

  grid.innerHTML = products.map(p => `
    <div class="product-card bg-white rounded-xl shadow-sm">
      <div
                  class="relative h-40 bg-gray-100 flex items-center justify-center overflow-hidden"
                >
                  <img
                    class="w-full h-full object-contain group-hover:scale-110 transition-transform duration-300"
                    src="${p.image || "Unknown Brand"}"
                    alt="Product Name"
                    loading="lazy"
                  /> 

                  <!-- Nutri-Score Badge -->
                  <div
                    class="absolute top-2 left-2 bg-green-500 text-white text-xs font-bold px-2 py-1 rounded uppercase"
                  >
                    Nutri-Score ${p.nutritionGrade}
                  </div> 

                  <!-- NOVA Badge -->
                   <div
                    class="absolute top-2 right-2 bg-lime-500 text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center"
                    title="NOVA 2"
                  >
                    ${p.novaGroup}
                  </div>
                </div>
    <div class="p-4">
        <p class="text-xs text-emerald-600 font-semibold mb-1">
          ${p.brand || "Unknown Brand"}
        </p>

        <h3 class="font-bold text-gray-900 mb-2">
          ${p.name || "No name"}
        </h3>

        <div class="flex items-center gap-3 text-xs text-gray-500 mb-3">
          <span>
            <i class="fa-solid fa-fire mr-1"></i>
            ${p.nutrients?.calories || 0} kcal
          </span>
        </div>

        <div class="grid grid-cols-4 gap-1 text-center">
          <div class="bg-emerald-50 rounded p-1.5">
            <p class="text-xs font-bold text-emerald-700">
              ${p.nutrients?.protein || 0}g
            </p>
            <p class="text-[10px] text-gray-500">Protein</p>
          </div>

          <div class="bg-blue-50 rounded p-1.5">
            <p class="text-xs font-bold text-blue-700">
              ${p.nutrients?.carbohydrates || 0}g
            </p>
            <p class="text-[10px] text-gray-500">Carbs</p>
          </div>

          <div class="bg-purple-50 rounded p-1.5">
            <p class="text-xs font-bold text-purple-700">
              ${p.nutrients?.fat || 0}g
            </p>
            <p class="text-[10px] text-gray-500">Fat</p>
          </div>

          <div class="bg-orange-50 rounded p-1.5">
            <p class="text-xs font-bold text-orange-700">
              ${p.nutrients?.sugar || 0}g
            </p>
            <p class="text-[10px] text-gray-500">Sugar</p>
          </div>
        </div>
      </div>
    </div>
  `).join("");
}

let savedMeals = [];

if (localStorage.getItem("savedMeals")) {
    savedMeals = JSON.parse(localStorage.getItem("savedMeals"));
    updateTodayNutrition(savedMeals)
    updateLoggedItems(savedMeals)
 

}

const daysOfWeek = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const months = ['Jan', 'February', 'March', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sept', 'Oct', 'Nov', 'Dec'];


  const date = new Date();
  const dayOfWeek = daysOfWeek[date.getDay()];
  const dayOfMonth = date.getDate();
  const month = months[date.getMonth()];
  const year = date.getFullYear();



function updateTodayNutrition(savedMeals) {
  let totalCalories = 0;
  let totalProtein = 0;
  let totalCarbs = 0;
  let totalFat = 0;

  savedMeals.forEach(meal => {
    totalCalories += meal.nutritionPerServing.calories * meal.servings;
    totalProtein += meal.nutritionPerServing.protein * meal.servings;
    totalCarbs += meal.nutritionPerServing.carbs * meal.servings;
    totalFat += meal.nutritionPerServing.fat * meal.servings;
  });

  const dailyLimits = {
    calories: 2000,
    protein: 50,
    carbs: 250,
    fat: 65
  };

  function updateBar(idContainer, idText, current, max) {
    const bar = document.querySelector(`#${idContainer} .bg-*`); // سنصلحها لاحقاً
    const percent = Math.min((current / max) * 100, 100).toFixed(1);

    const barDiv = document.querySelector(`#${idContainer} > div.bg-gray-200 > div`);
    if (barDiv) {
      barDiv.style.width = percent + "%";
    }

    const textSpan = document.querySelector(`#${idContainer} span.text-gray-500`);
    if (textSpan) {
      textSpan.innerText = `${current.toFixed(0)} / ${max} ${idContainer === 'calories-bar' ? 'kcal' : 'g'}`;
    }
  }


  const caloriesBar = document.querySelector("#foodlog-today-section > div.grid > div:nth-child(1)");
  if (caloriesBar) {
    const percent = Math.min((totalCalories / dailyLimits.calories) * 100, 100).toFixed(1);
    caloriesBar.querySelector("div.bg-emerald-500").style.width = percent + "%";
    caloriesBar.querySelector("span.text-gray-500").innerText = `${totalCalories.toFixed(0)} / ${dailyLimits.calories} kcal`;
  }

  const proteinBar = document.querySelector("#foodlog-today-section > div.grid > div:nth-child(2)");
  if (proteinBar) {
    const percent = Math.min((totalProtein / dailyLimits.protein) * 100, 100).toFixed(1);
    proteinBar.querySelector("div.bg-blue-500").style.width = percent + "%";
    proteinBar.querySelector("span.text-gray-500").innerText = `${totalProtein.toFixed(0)} / ${dailyLimits.protein} g`;
  }

  const carbsBar = document.querySelector("#foodlog-today-section > div.grid > div:nth-child(3)");
  if (carbsBar) {
    const percent = Math.min((totalCarbs / dailyLimits.carbs) * 100, 100).toFixed(1);
    carbsBar.querySelector("div.bg-amber-500").style.width = percent + "%";
    carbsBar.querySelector("span.text-gray-500").innerText = `${totalCarbs.toFixed(0)} / ${dailyLimits.carbs} g`;
  }

  const fatBar = document.querySelector("#foodlog-today-section > div.grid > div:nth-child(4)");
  if (fatBar) {
    const percent = Math.min((totalFat / dailyLimits.fat) * 100, 100).toFixed(1);
    fatBar.querySelector("div.bg-purple-500").style.width = percent + "%";
    fatBar.querySelector("span.text-gray-500").innerText = `${totalFat.toFixed(0)} / ${dailyLimits.fat} g`;
  }
}

function updateLoggedItems(savedMeals) {
  const loggedItemsList = document.getElementById("logged-items-list");
  const loggedItemsCount = document.querySelector("#foodlog-today-section h4");

  if (!loggedItemsList || !loggedItemsCount) return;

  if (savedMeals.length === 0) {
    loggedItemsCount.textContent = `Logged Items (0)`;
    loggedItemsList.innerHTML = `
      <div class="text-center py-8 text-gray-500">
        <i class="fa-solid fa-utensils text-4xl mb-3 text-gray-300"></i>
        <p class="font-medium">No meals logged today</p>
        <p class="text-sm">Add meals from the Meals page or scan products</p>
      </div>
    `;
    document.getElementById("clear-foodlog").style.display = "none";
    return;
  }


  loggedItemsCount.textContent = `Logged Items (${savedMeals.length})`;
  document.getElementById("clear-foodlog").style.display = "inline-block";

  
  loggedItemsList.innerHTML = savedMeals
    .map(
      (meal, index) => `
      <div class="flex items-center justify-between p-3 rounded-xl bg-gray-100">
        <div class="flex items-center gap-3">
          <img
            src="${meal.thumbnail}"
            alt="${meal.name}"
            class="w-10 h-10 rounded-lg object-cover"
          />
          <div>
            <p class="font-semibold">${meal.name}</p>
            <p class="text-xs text-gray-600">Servings: ${meal.servings}</p>
          </div>
        </div>
        <button data-index="${index}" class="text-red-500 hover:text-red-600 delete-meal-btn" title="Remove meal">
          <i class="fa-solid fa-trash"></i>
        </button>
      </div>
    `
    )
    .join("");


  document.querySelectorAll(".delete-meal-btn").forEach(btn => {
    btn.onclick = () => {
      const index = parseInt(btn.dataset.index);
      if (!isNaN(index)) {
        savedMeals.splice(index, 1);
        localStorage.setItem("savedMeals", JSON.stringify(savedMeals));
        updateLoggedItems(savedMeals);
        updateTodayNutrition(savedMeals);
      }
    };
  });
}

function getDatePlusDays(daysToAdd = 0) {
  const date = new Date();
  date.setDate(date.getDate() + daysToAdd);
  return date;
}

function getDayName(date) {
  return date.toLocaleDateString('en-US', { weekday: 'short' });
}


function getDayNumber(date) {
  return date.getDate();
}





addDailyNutritionCard(0, 1305, 3);  
addDailyNutritionCard(1, 1450, 4);  
addDailyNutritionCard(2, 1200, 2);  

document.getElementById("log-meal").addEventListener("click",()=>{
 const foodLogSec = document.getElementById("foodlog-section")
  foodLogSec.classList.remove('hidden')
 
  foodLogSec.innerHTML = `
  <div class="max-w-7xl mx-auto">
          <!-- Page Header -->
          <div
            class="bg-linear-to-r from-indigo-600 to-purple-600 rounded-2xl p-6 mb-6 text-white"
          >
            <div class="flex items-center justify-between">
              <div>
                <h2 class="text-2xl font-bold mb-2">
                  <i class="fa-solid fa-clipboard-list mr-2"></i>
                  Daily Food Log
                </h2>
                <p class="opacity-90">
                  Track and monitor your daily nutrition intake
                </p>
              </div>
              <div class="text-right">
                <p class="text-sm opacity-80">Today</p>
                <p class="text-xl font-bold" id="foodlog-date">
                  ${dayOfWeek}, ${month} ${dayOfMonth}
                </p>
              </div>
            </div>
          </div>

          <!-- Today's Summary with Progress -->
          <div
            id="foodlog-today-section"
            class="bg-white rounded-2xl p-6 mb-6 border-2 border-gray-200"
          >
            <h3 class="text-lg font-bold text-gray-900 mb-4">
              <i class="fa-solid fa-fire text-orange-500 mr-2"></i>
              Today's Nutrition
            </h3>

            <!-- Progress Bars -->
            <div
              class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6"
            >
              <!-- Calories Progress -->
              <div class="bg-emerald-50 rounded-xl p-4">
                <div class="flex items-center justify-between mb-2">
                  <span class="text-sm font-semibold text-gray-700"
                    >Calories</span
                  >
                  <span class="text-sm text-gray-500">0 / 2000 kcal</span>
                </div>
                <div class="w-full bg-gray-200 rounded-full h-2.5">
                  <div
                    class="bg-emerald-500 h-2.5 rounded-full"
                    style="width: 0%"
                  ></div>
                </div>
              </div>
              <!-- Protein Progress -->
              <div class="bg-blue-50 rounded-xl p-4">
                <div class="flex items-center justify-between mb-2">
                  <span class="text-sm font-semibold text-gray-700"
                    >Protein</span
                  >
                  <span class="text-sm text-gray-500">0 / 50 g</span>
                </div>
                <div class="w-full bg-gray-200 rounded-full h-2.5">
                  <div
                    class="bg-blue-500 h-2.5 rounded-full"
                    style="width: 0%"
                  ></div>
                </div>
              </div>
              <!-- Carbs Progress -->
              <div class="bg-amber-50 rounded-xl p-4">
                <div class="flex items-center justify-between mb-2">
                  <span class="text-sm font-semibold text-gray-700">Carbs</span>
                  <span class="text-sm text-gray-500">0 / 250 g</span>
                </div>
                <div class="w-full bg-gray-200 rounded-full h-2.5">
                  <div
                    class="bg-amber-500 h-2.5 rounded-full"
                    style="width: 0%"
                  ></div>
                </div>
              </div>
              <!-- Fat Progress -->
              <div class="bg-purple-50 rounded-xl p-4">
                <div class="flex items-center justify-between mb-2">
                  <span class="text-sm font-semibold text-gray-700">Fat</span>
                  <span class="text-sm text-gray-500">0 / 65 g</span>
                </div>
                <div class="w-full bg-gray-200 rounded-full h-2.5">
                  <div
                    class="bg-purple-500 h-2.5 rounded-full"
                    style="width: 0%"
                  ></div>
                </div>
              </div>
            </div>

            <!-- Logged Items -->
            <div class="border-t border-gray-200 pt-4">
              <div class="flex items-center justify-between mb-3">
                <h4 class="text-sm font-semibold text-gray-700">
                  Logged Items (0)
                </h4>
                <button
                  id="clear-foodlog"
                  class="text-red-500 hover:text-red-600 text-sm font-medium"
                  style="display: none"
                >
                  <i class="fa-solid fa-trash mr-1"></i>Clear All
                </button>
              </div>

              <div id="logged-items-list" class="space-y-2">
                <!-- Empty State -->
                <div class="text-center py-8 text-gray-500">
                  <i
                    class="fa-solid fa-utensils text-4xl mb-3 text-gray-300"
                  ></i>
                  <p class="font-medium">No meals logged today</p>
                  <p class="text-sm">
                    Add meals from the Meals page or scan products
                  </p>
                </div>
              </div>
            </div>
          </div>

          <!-- Weekly Overview -->
          <div class="bg-white rounded-2xl p-6 mb-6 border-2 border-gray-200">
            <h3 class="text-lg font-bold text-gray-900 mb-4">
              <i class="fa-solid fa-calendar-week text-indigo-500 mr-2"></i>
              Weekly Overview
            </h3>

            <div
              id="weekly-chart"
              class="h-64 bg-gray-50 rounded-xl flex items-center justify-center"
            >
              
            </div>
            
            <div class="text-center grid grid-cols-7 gap-2">
            <div id="daily-nutrition-container">
                                <p class="text-xs text-gray-500 mb-1">Sun</p>
                                <p class="text-sm font-medium text-gray-900">18</p>
                                <div class="mt-2 text-emerald-600">
                                    <p class="text-lg font-bold">1305</p>
                                    <p class="text-xs">kcal</p>
                                </div>
                                <p class="text-xs text-gray-400 mt-1">3 items</p>
                            </div>
            </div>
          </div>

          <!-- Quick Actions -->
          <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
            <button
              class="quick-log-btn bg-white rounded-xl p-4 border-2 border-gray-200 hover:border-emerald-500 transition-all text-left flex items-center gap-4"
            >
              <div
                class="w-12 h-12 rounded-xl bg-emerald-100 flex items-center justify-center"
              >
                <i class="fa-solid fa-plus text-emerald-600 text-xl"></i>
              </div>
              <div>
                <p class="font-semibold text-gray-900">Log a Meal</p>
                <p class="text-sm text-gray-500">Add from recipes</p>
              </div>
            </button>

            <button
              class="quick-log-btn bg-white rounded-xl p-4 border-2 border-gray-200 hover:border-teal-500 transition-all text-left flex items-center gap-4"
            >
              <div
                class="w-12 h-12 rounded-xl bg-teal-100 flex items-center justify-center"
              >
                <i class="fa-solid fa-barcode text-teal-600 text-xl"></i>
              </div>
              <div>
                <p class="font-semibold text-gray-900">Scan Product</p>
                <p class="text-sm text-gray-500">Use barcode scanner</p>
              </div>
            </button>

            <button
              class="quick-log-btn bg-white rounded-xl p-4 border-2 border-gray-200 hover:border-purple-500 transition-all text-left flex items-center gap-4"
            >
              <div
                class="w-12 h-12 rounded-xl bg-purple-100 flex items-center justify-center"
              >
                <i class="fa-solid fa-pencil text-purple-600 text-xl"></i>
              </div>
              <div>
                <p class="font-semibold text-gray-900">Custom Entry</p>
                <p class="text-sm text-gray-500">Add custom food</p>
              </div>
            </button>
          </div>
        </div>
  `


   savedMeals = JSON.parse(localStorage.getItem("savedMeals") || "[]");
  updateTodayNutrition(savedMeals);
  updateLoggedItems(savedMeals)

  const clearBtn = document.getElementById("clear-foodlog");
  if (clearBtn) {
    clearBtn.style.display = savedMeals.length > 0 ? "inline-block" : "none";
    clearBtn.onclick = () => {
      localStorage.removeItem("savedMeals");
      updateTodayNutrition([]);
      updateLoggedItems([])
    };
  }

})

function addDailyNutritionCard(daysToAdd = 0, calories = 0, itemsCount = 0) {
  const date = getDatePlusDays(daysToAdd);
  const dayName = getDayName(date);
  const dayNumber = getDayNumber(date);

  const container = document.getElementById('daily-nutrition-container'); // تأكد من وجود هذا العنصر في الـ HTML

  const card = document.createElement('div');
  card.classList.add('text-center');

  card.innerHTML = `
    <p class="text-xs text-gray-500 mb-1">${dayName}</p>
    <p class="text-sm font-medium text-gray-900">${dayNumber}</p>
    <div class="mt-2 text-emerald-600">
      <p class="text-lg font-bold">${calories}</p>
      <p class="text-xs">kcal</p>
    </div>
    <p class="text-xs text-gray-400 mt-1">${itemsCount} items</p>
  `;

  container.appendChild(card);
}

console.log(savedMeals)

async function showMealAlert(mealId) {
  try {
    const meal = recipesIcons.find(m => m.id == mealId);
    if (!meal) throw new Error("Meal not found in recipesIcons");

    if (!meal.ingredients) {
      const res = await fetch(`https://nutriplan-api.vercel.app/api/meals/${mealId}`);
      if (!res.ok) throw new Error("Failed to fetch meal details");
      const mealDetails = await res.json();
      meal.ingredients = mealDetails.ingredients; // أضف المكونات للوجبة
    }

    const nutrition = await analyzeMealFromRecipe(meal);

    let servings = 1;
    const base = nutrition.perServing;
     Swal.fire({
      showConfirmButton: false,
      width: 440,
      html: `
        <div style="padding:20px;font-family:Arial">
          <div style="display:flex;gap:12px;margin-bottom:15px;">
            <img src="${meal.thumbnail}"
              style="width:60px;height:60px;border-radius:12px;object-fit:cover;">
            <div>
              <h3 style="margin:0">Log This Meal</h3>
              <p style="margin:0;color:#666">${meal.name}</p>
            </div>
          </div>

          <p><strong>Number of Servings</strong></p>
          <div style="display:flex;justify-content:center;gap:10px;">
            <button id="minus-btn">-</button>
            <span id="serving-count">1</span>
            <button id="plus-btn">+</button>
          </div>


           <div class="bg-emerald-50 rounded-xl p-4 mb-6">
          <p class="text-sm text-gray-600 mb-2">Estimated nutrition per serving:</p>
          <div class="grid grid-cols-2 gap-2 text-center">
            <div>
            <p class="text-lg font-bold text-emerald-600"id="modal-calories">${nutrition.perServing.calories} </p>
            <p class="text-xs text-gray-500">Calories</p>
            </div>
            <div>
            <p class="text-lg font-bold text-emerald-600"id="modal-protein">${nutrition.perServing.protein}g</p>
            <p class="text-xs text-gray-500">Protein</p>
            </div>
            <div>
            <p class="text-lg font-bold text-amber-600"id="modal-carps">${nutrition.perServing.carbs}g</p>
            <p class="text-xs text-gray-500">Carbs</p>
            </div>
            <div>
            <p class="text-lg font-bold text-purple-600"id="modal-fat">${nutrition.perServing.fat}g</p>
            <p class="text-xs text-gray-500">Fat</p>
            </div>
          </div>
          </div>

          <div class="flex gap-3" >
            <button class="flex-1 py-3 bg-gray-100 text-gray-700 rounded-xl font-semibold hover:bg-gray-200 transition-all" id="cancel-btn">Cancel</button>
            <button class="flex-1 py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-all" id="confirm-btn">Log Meal</button>
          </div>
        </div>
      `,
      didOpen: () => {
        const minus = document.getElementById("minus-btn");
        const plus = document.getElementById("plus-btn");
        const count = document.getElementById("serving-count");

        const cal = document.getElementById("modal-calories");
        const protein = document.getElementById("modal-protein");
        const carbs = document.getElementById("modal-carps");
        const fat = document.getElementById("modal-fat");

        function update() {
          count.innerText = servings;
          cal.innerText = base.calories * servings;
          protein.innerText = base.protein * servings;
          carbs.innerText = base.carbs * servings;
          fat.innerText = base.fat * servings;
        }

        minus.onclick = () => {
          if (servings > 1) {
            servings--;
            update();
          }
        };

        plus.onclick = () => {
          servings++;
          update();
        };

        document.getElementById("cancel-btn").onclick = () => Swal.close();

        document.getElementById("confirm-btn").onclick = () => {
  // جلب الوجبات المحفوظة من localStorage أو إنشاء مصفوفة جديدة
   savedMeals = JSON.parse(localStorage.getItem("savedMeals") || "[]");

  // إضافة الوجبة الحالية مع عدد الحصص
  savedMeals.push({
    id: meal.id,
    name: meal.name,
    thumbnail: meal.thumbnail,
    servings: servings,
    nutritionPerServing: base
  });

  // حفظ المصفوفة مرة أخرى في localStorage
  localStorage.setItem("savedMeals", JSON.stringify(savedMeals));

  Swal.fire("Saved!", `${meal.name} logged with ${servings} serving(s)`, "success");
  Swal.close();
};
        // document.getElementById("confirm-btn").onclick = () => {
        //   Swal.fire("Saved!", `${meal.name} logged`, "success");
        // };
      }
    });

    

  } catch (error) {
    console.error(error);
    Swal.fire("Error", error.message || "Failed to load meal info", "error");
  }
}


function getEmbedUrl(url) {
  if (!url) return "";
  const videoId = url.split("v=")[1]?.split("&")[0];
  return videoId ? `https://www.youtube.com/embed/${videoId}` : "";
}

 function displayMealRecipe(mealId) {
   const MealInfo = recipesIcons.find(meal => meal.id == mealId);
  if (!MealInfo) return;
    let container = "";
    const ingredientsHTML = MealInfo.ingredients
  .map(item => `
 <div
                    class="flex items-center gap-3 p-3 bg-gray-50 rounded-xl hover:bg-emerald-50 transition-colors"
                  >
                    <input
                      type="checkbox"
                      class="ingredient-checkbox w-5 h-5 text-emerald-600 rounded border-gray-300"
                    />
                    <span class="text-gray-700">
                      <span class="font-medium text-gray-900">${item.measure}</span> ${item.ingredient}
                    </span>
                  </div>
  `)
  .join("");

  const instrucHTML = MealInfo.instructions
  .map((insItem, index) => `
 <div
                    class="flex gap-4 p-4 rounded-xl hover:bg-gray-50 transition-colors"
                  >
                    <div
                      class="w-10 h-10 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold shrink-0"
                    >
                      ${index+1}
                    </div>
                    <p class="text-gray-700 leading-relaxed pt-2">
                      ${insItem}
                    </p>
                  </div>
  `)
  .join("");
    container =`
    <div class="max-w-7xl mx-auto">
          <!-- Back Button -->
          <button
            id="back-to-meals-btn"
            class="flex items-center gap-2 text-gray-600 hover:text-emerald-600 font-medium mb-6 transition-colors"
          >
            <i class="fa-solid fa-arrow-left"></i>
            <span>Back to Recipes</span>
          </button>

          <!-- Hero Section -->
          <div class="bg-white rounded-2xl shadow-lg overflow-hidden mb-8">
            <div class="relative h-80 md:h-96">
              <img
                src="${MealInfo.thumbnail}"
                alt="${MealInfo.name}"
                class="w-full h-full object-cover"
              />
              <div
                class="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"
              ></div>
              <div class="absolute bottom-0 left-0 right-0 p-8">
                <div class="flex items-center gap-3 mb-3">
                  <span
                    class="px-3 py-1 bg-emerald-500 text-white text-sm font-semibold rounded-full"
                    >${MealInfo.category}</span
                  >
                  <span
                    class="px-3 py-1 bg-blue-500 text-white text-sm font-semibold rounded-full"
                    >${MealInfo.area}</span
                  >
                  <span
                    class="px-3 py-1 bg-purple-500 text-white text-sm font-semibold rounded-full"
                    >${MealInfo.tags[0]}</span
                  >
                </div>
                <h1 class="text-3xl md:text-4xl font-bold text-white mb-2">
                  ${MealInfo.name}
                </h1>
                <div class="flex items-center gap-6 text-white/90">
                  <span class="flex items-center gap-2">
                    <i class="fa-solid fa-clock"></i>
                    <span>30 min</span>
                  </span>
                  <span class="flex items-center gap-2">
                    <i class="fa-solid fa-utensils"></i>
                    <span id="hero-servings">4 servings</span>
                  </span>
                  <span class="flex items-center gap-2">
                    <i class="fa-solid fa-fire"></i>
                    <span id="hero-calories">485 cal/serving</span>
                  </span>
                </div>
              </div>
            </div>
          </div>

          <!-- Action Buttons -->
          <div class="flex flex-wrap gap-3 mb-8">
            <button
              id="log-meal-btn"
              class="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-all"
              data-meal-id="${MealInfo.id}"
            >
              <i class="fa-solid fa-clipboard-list"></i>
              <span>Log This Meal</span>
            </button>
          </div>

          <!-- Main Content Grid -->
          <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <!-- Left Column - Ingredients & Instructions -->
            <div class="lg:col-span-2 space-y-8">
              <!-- Ingredients -->
              <div class="bg-white rounded-2xl shadow-lg p-6">
                <h2
                  class="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2"
                >
                  <i class="fa-solid fa-list-check text-emerald-600"></i>
                  Ingredients
                  <span class="text-sm font-normal text-gray-500 ml-auto"
                    >${MealInfo.ingredients.length}</span
                  >
                </h2>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
                                                                                                                         
                ${ingredientsHTML}
                  
                </div>
              </div>

              <!-- Instructions -->
              <!-- <div class="bg-white rounded-2xl shadow-lg p-6">
                <h2
                  class="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2"
                >
                  <i class="fa-solid fa-shoe-prints text-emerald-600"></i>
                  Instructions
                </h2>
                <div class="space-y-4">
                  ${instrucHTML} 
                </div>
              </div> 

              <!-- Video Section -->
              <div class="bg-white rounded-2xl shadow-lg p-6">
                <h2
                  class="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2"
                >
                  <i class="fa-solid fa-video text-red-500"></i>
                  Video Tutorial
                </h2>
                <div
                  class="relative aspect-video rounded-xl overflow-hidden bg-gray-100"
                >
                  <iframe
                    src="${getEmbedUrl(MealInfo.youtube)}"
                    class="absolute inset-0 w-full h-full"
                    frameborder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowfullscreen
                  >
                  </iframe>
                </div>
              </div>
            </div>

            <!-- Right Column - Nutrition -->
            <div class="space-y-6">
              <!-- Nutrition Facts -->
              <div class="bg-white rounded-2xl shadow-lg p-6 sticky top-24">
                <h2
                  class="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2"
                >
                  <i class="fa-solid fa-chart-pie text-emerald-600"></i>
                  Nutrition Facts
                </h2>
                <div id="nutrition-facts-container">
                  <p class="text-sm text-gray-500 mb-4">Per serving</p>

                  <div
                    class="text-center py-4 mb-4 bg-linear-to-br from-emerald-50 to-teal-50 rounded-xl"
                  >
                    <p class="text-sm text-gray-600">Calories per serving</p>
                    <p class="text-4xl font-bold text-emerald-600">485</p>
                    <p class="text-xs text-gray-500 mt-1">Total: 1940 cal</p>
                  </div>

                  <div class="space-y-4">
                    <div class="flex items-center justify-between">
                      <div class="flex items-center gap-2">
                        <div class="w-3 h-3 rounded-full bg-emerald-500"></div>
                        <span class="text-gray-700">Protein</span>
                      </div>
                      <span class="font-bold text-gray-900">42g</span>
                    </div>
                    <div class="w-full bg-gray-100 rounded-full h-2">
                      <div
                        class="bg-emerald-500 h-2 rounded-full"
                        style="width: 84%"
                      ></div>
                    </div>

                    <div class="flex items-center justify-between">
                      <div class="flex items-center gap-2">
                        <div class="w-3 h-3 rounded-full bg-blue-500"></div>
                        <span class="text-gray-700">Carbs</span>
                      </div>
                      <span class="font-bold text-gray-900">52g</span>
                    </div>
                    <div class="w-full bg-gray-100 rounded-full h-2">
                      <div
                        class="bg-blue-500 h-2 rounded-full"
                        style="width: 17%"
                      ></div>
                    </div>

                    <div class="flex items-center justify-between">
                      <div class="flex items-center gap-2">
                        <div class="w-3 h-3 rounded-full bg-purple-500"></div>
                        <span class="text-gray-700">Fat</span>
                      </div>
                      <span class="font-bold text-gray-900">8g</span>
                    </div>
                    <div class="w-full bg-gray-100 rounded-full h-2">
                      <div
                        class="bg-purple-500 h-2 rounded-full"
                        style="width: 12%"
                      ></div>
                    </div>

                    <div class="flex items-center justify-between">
                      <div class="flex items-center gap-2">
                        <div class="w-3 h-3 rounded-full bg-orange-500"></div>
                        <span class="text-gray-700">Fiber</span>
                      </div>
                      <span class="font-bold text-gray-900">4g</span>
                    </div>
                    <div class="w-full bg-gray-100 rounded-full h-2">
                      <div
                        class="bg-orange-500 h-2 rounded-full"
                        style="width: 14%"
                      ></div>
                    </div>

                    <div class="flex items-center justify-between">
                      <div class="flex items-center gap-2">
                        <div class="w-3 h-3 rounded-full bg-pink-500"></div>
                        <span class="text-gray-700">Sugar</span>
                      </div>
                      <span class="font-bold text-gray-900">12g</span>
                    </div>
                    <div class="w-full bg-gray-100 rounded-full h-2">
                      <div
                        class="bg-pink-500 h-2 rounded-full"
                        style="width: 24%"
                      ></div>
                    </div>
                  </div>

                  <div class="mt-6 pt-6 border-t border-gray-100">
                    <h3 class="text-sm font-semibold text-gray-900 mb-3">
                      Vitamins & Minerals (% Daily Value)
                    </h3>
                    <div class="grid grid-cols-2 gap-3 text-sm">
                      <div class="flex justify-between">
                        <span class="text-gray-600">Vitamin A</span>
                        <span class="font-medium">15%</span>
                      </div>
                      <div class="flex justify-between">
                        <span class="text-gray-600">Vitamin C</span>
                        <span class="font-medium">25%</span>
                      </div>
                      <div class="flex justify-between">
                        <span class="text-gray-600">Calcium</span>
                        <span class="font-medium">4%</span>
                      </div>
                      <div class="flex justify-between">
                        <span class="text-gray-600">Iron</span>
                        <span class="font-medium">12%</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
    `;
 

  document.getElementById("meal-details").innerHTML = container
  document.getElementById("meal-details").classList.remove("hidden")
analyzeMealFromRecipe(MealInfo)
}

function displayNutritionData(data) {
  let box = "";
  box =`
  <p class="text-sm text-gray-500 mb-4">Per serving</p>

                  <div
                    class="text-center py-4 mb-4 bg-linear-to-br from-emerald-50 to-teal-50 rounded-xl"
                  >
                    <p class="text-sm text-gray-600">Calories per serving</p>
                    <p class="text-4xl font-bold text-emerald-600">${data.perServing.calories}</p>
                    <p class="text-xs text-gray-500 mt-1">Total: ${data.totals.calories} cal</p>
                  </div>

                  <div class="space-y-4">
                    <div class="flex items-center justify-between">
                      <div class="flex items-center gap-2">
                        <div class="w-3 h-3 rounded-full bg-emerald-500"></div>
                        <span class="text-gray-700">Protein</span>
                      </div>
                      <span class="font-bold text-gray-900">${data.perServing.protein}g</span>
                    </div>
                    <div class="w-full bg-gray-100 rounded-full h-2">
                      <div
                        class="bg-emerald-500 h-2 rounded-full"
                        style="width:${((data.perServing.protein)/50)*100} %"
                      ></div>
                    </div>

                    <div class="flex items-center justify-between">
                      <div class="flex items-center gap-2">
                        <div class="w-3 h-3 rounded-full bg-blue-500"></div>
                        <span class="text-gray-700">Carbs</span>
                      </div>
                      <span class="font-bold text-gray-900">${data.perServing.carbs}g</span>
                    </div>
                    <div class="w-full bg-gray-100 rounded-full h-2">
                      <div
                        class="bg-blue-500 h-2 rounded-full"
                        style="width: ${((data.perServing.carbs)/300)*100}%"
                      ></div>
                    </div>

                    <div class="flex items-center justify-between">
                      <div class="flex items-center gap-2">
                        <div class="w-3 h-3 rounded-full bg-purple-500"></div>
                        <span class="text-gray-700">Fat</span>
                      </div>
                      <span class="font-bold text-gray-900">${data.perServing.fat}g</span>
                    </div>
                    <div class="w-full bg-gray-100 rounded-full h-2">
                      <div
                        class="bg-purple-500 h-2 rounded-full"
                        style="width: ${(((data.perServing.fat)/67)*100)>100?100:((data.perServing.fat)/67)*100}%"
                      ></div>
                    </div>

                    <div class="flex items-center justify-between">
                      <div class="flex items-center gap-2">
                        <div class="w-3 h-3 rounded-full bg-orange-500"></div>
                        <span class="text-gray-700">Fiber</span>
                      </div>
                      <span class="font-bold text-gray-900">${data.perServing.fiber}g</span>
                    </div>
                    <div class="w-full bg-gray-100 rounded-full h-2">
                      <div
                        class="bg-orange-500 h-2 rounded-full"
                        style="width: ${(((data.perServing.fiber)/30)*100)>100?100:((data.perServing.fiber)/30)*100}%"
                      ></div>
                    </div>

                    <div class="flex items-center justify-between">
                      <div class="flex items-center gap-2">
                        <div class="w-3 h-3 rounded-full bg-pink-500"></div>
                        <span class="text-gray-700">Sugar</span>
                      </div>
                      <span class="font-bold text-gray-900">${data.perServing.sugar}g</span>
                    </div>
                    <div class="w-full bg-gray-100 rounded-full h-2">
                      <div
                        class="bg-pink-500 h-2 rounded-full"
                        style="width: ${(((data.perServing.sugar)/50)*100)>100?100:((data.perServing.sugar)/50)*100}%"
                      ></div>
                    </div>
                  </div>

                  <div class="mt-6 pt-6 border-t border-gray-100">
                    <h3 class="text-sm font-semibold text-gray-900 mb-3">
                      Other
                    </h3>
                    <div class="grid grid-cols-2 gap-3 text-sm">
                      <div class="flex justify-between">
                        <span class="text-gray-600">Cholesterol</span>
                        <span class="font-medium">${data.perServing.cholesterol}mg</span>
                      </div>
                      <div class="flex justify-between">
                        <span class="text-gray-600">Sodium</span>
                        <span class="font-medium">${data.perServing.sodium}mg</span>
                      </div>
                      
                      
                    </div>
                  </div>
  `;


  document.getElementById("nutrition-facts-container").innerHTML = box

  window.currentMealData = data
}




let nutritionInfo = []








/**
 * NutriPlan - Main Entry Point
 * 
 * This is the main entry point for the application.
 * Import your modules and initialize the app here.
 */


