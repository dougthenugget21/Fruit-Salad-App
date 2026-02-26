const fruitForm = document.querySelector('#inputSection form')
const fruitList = document.querySelector('#fruitSection ul')
const fruitNutrition = document.querySelector('#nutritionSection p')
const API_KEY = '54809870-0acaffd6ff75383191a11ec4e'

fruitForm.addEventListener('submit', extractFruit)

function extractFruit(e) {
    e.preventDefault()
    fetchFruit(e.target.fruitInput.value)
    e.target.fruitInput.value = ''
}

let cal = 0

function addFruit(fruit) {
    const li = document.createElement('li')
    li.textContent = fruit.name
    
    fruitList.appendChild(li)
    cal += fruit.nutritions.calories
    fruitNutrition.textContent = cal
}

function removeFruit(event) {
  const li = event.target;
  const calories = Number(li.dataset.calories);
  li.addEventListener('click', removeFruit);
}

function addFruitImage(fruit) {
    const image = document.querySelector('#imgSection img');
    image.src = fruit.hits[4].largeImageURL
    image.style.width = '60%';
    console.log(fruit);
}

async function fetchFruit(fruit) {
    try {
        const resp = await fetch(`https://fruit-api-5v0j.onrender.com/fruits/${fruit}`)
        const test = await fetch(`https://pixabay.com/api/?key=54809870-0acaffd6ff75383191a11ec4e&q=${fruit}&image_type=photo`)
    
        if (resp.ok) {
            const fruitData = await test.json()
            const data = await resp.json()
            addFruit(data)
            addFruitImage(fruitData)
        } else {
            throw `Error: http status code ${resp.status}`
        } 
    } catch (err) {
            console.log(err)
        }
}

function removeFruit(e) {
    e.target.remove()
}

