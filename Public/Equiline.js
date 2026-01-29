console.log('ciao mondo ^-^')

//VARIABILI


const page = document.querySelectorAll ('#page')
const links = document.querySelectorAll('.offcanvas .nav-link')
const cardContainer = document.querySelector('#cardContainer')


//sidebar function
links.forEach(link => {
  links.addEventListener('click', (e) => {
    e.preventDefault(); // blocca reload
    const targetId = link.getAttribute('href')
    
    page.forEach(p => p.classList.remove('active')); // nasconde tutte
    document.getElementById(targetId).classList.add('active'); // mostra quella giusta
  });
});



// fetch ("https://striveschool-api.herokuapp.com/api/product/", {
//     headers: {
//         Authorization: "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJfaWQiOiI2ODdiNGEyYjQwMTRhZjAwMTVmMGM1NjAiLCJpYXQiOjE3Njk0NjIwMDQsImV4cCI6MTc3MDY3MTYwNH0.d3NY2TX5RXE3ivlAF9hE304tVCaGi6PVb9dYzv2rH0A"
//     }
// })
//     .then(res => res.json())
//     .then(data => {
//         const card = data.map(product => `
//     <div class="card" >
//     <img src="${product.imageUrl}" class="card-img-top" alt="...">
//     <div class="card-body">
//     <h5 class="card-title">${product.name}</h5>
//     <p class="card-text">${product.description}</p>
//     <a href="/product.html?id${product._id}" class="btn btn-primary">Details</a>
//     </div>
//     </div>`)
//         cardContainer.innerHTML = card.join(' ')
//     })



//FUNZIONI