let food=document.querySelector('.food')

let indian=document.querySelector('#indian')
let canadian=document.querySelector('#canadian')
let american=document.querySelector('#american')
let thai=document.querySelector('#thai')
let british=document.querySelector('#british')
let russian=document.querySelector('#russian')
let recipe;
const fetchData=async(area)=>{
    const api=await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?a=${area}`)
    const data=await api.json();
    recipe = data.meals;
    showData(recipe)
    
};

let showData =(recipe)=>{
    food.innerHTML = recipe.map((meal)=>
        `<div class="main">
        <div class="img-box">
        <img src="${meal.strMealThumb}" alt="${meal.strMeal}" class="poster"/>
        </div>
        <h4>${meal.strMeal}</h4>
        </div>`
       ).join(" ")
}
const searchRecipe=async()=>{
    let input =document.querySelector('#search');
    input.addEventListener('keydown',async(e)=>{
        if(e.key==="Enter"){
            let inputValue = input.value
            console.log(inputValue)
            const api=await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${inputValue}`)
            const data=await api.json();
            recipe = data.meals;
            showData(recipe)
        }
    })
};
searchRecipe()

canadian.addEventListener('click',()=>
    fetchData('canadian'))
american.addEventListener('click',()=>
    fetchData('american'))
thai.addEventListener('click',()=>
    fetchData('thai'))
fetchData('indian')
british.addEventListener('click',()=>
    fetchData('british'))
russian.addEventListener('click',()=>
    fetchData('russian'))

