const jobListingSection = document.querySelector(".job-listings");

jobListingSection?.addEventListener("click", function (event) {
	const element = event.target;
	if (element.classList.contains("button-apply-job")) {
		element.textContent = "Aplicado!";
		element.style.background = "#4caf50";
		element.disabled = true;
	}
});

/* comentarios como otros
eventos interesantes */

//Propagacion de eventos, capturamos en evento cuando el usuario hace click dentro del elemento padre
//Luego especificamos que cuando ese click sea en el boton este evento viajara
//Del boton al article y del article al div

/* optional chaining */


/* const filter = document.querySelector("#filter-technology");
filter.addEventListener("change", function () {
  console.log(filter.value);
}); */

/* 

COMENTARIOS

const searchInput = document.querySelector('#empleos-search-input')

searchInput.addEventListener('input', ()=>{
  console.log(searchInput.value)
})
searchInput.addEventListener('blur', ()=>{
  console.log('se dispara cuando cambio el foco')
})

const seachForm = document.querySelector('#empleos-search-form')
seachForm.addEventListener('submit', function(event){
  event.preventDefault()
  console.log('submit')
})

document.addEventListener('keydown',(event)=>{
  console.log('tecla presionada', event.key)
  console.log('esta tocando la tecla shift', event.shiftKey)
  console.log('esta tocando la tecla ctrol', event.ctrlKey)
  console.log('esta tocando la tecla alt', event.altKey)
})
 */

/* LO QUE HICE YO

filterUbi.addEventListener("change", ()=>{


  const valorElegido = filterUbi.value.toLowerCase();
  const trabajos = document.querySelectorAll(".job-listings article")
  
  trabajos.forEach(trabajo =>{
	const ubicacion = trabajo.querySelector("small").textContent.toLowerCase();

	//si el usuario elige "remoto", se muestran solo los remoto
	if(valorElegido === "remoto" || ubicacion.includes(valorElegido)) {
	  trabajo.style.display = "block";
	}
	else {
	  trabajo.style.display = "none"
	}
  });
}) */

/* const experience = document.querySelector("#experience-level");
experience.addEventListener("change", ()=>{
  console.log(experience.value)
})
 */

// const buttons = document.querySelectorAll(".button-apply-job");
// Devuelve un noteList (una especie de array) con todos los botones que encuentre
// O una lista vacia [] si no encuentra ninguno

/* buttons.forEach(button =>{ 
  button.addEventListener("click", () => {
  button.textContent="Aplicado!"
  button.style.background = "#4caf50"
  button.disabled = true
  }); 
})
 */

/* 

// De esta manera solo recuperara el primer boton que encuentre
// Ignorara todos los demas

const boton = document.querySelector(".button-apply-job")
console.log(boton) //null si no lo encuentra 

if(boton !== null) {
  boton.addEventListener("click", function () {
	boton.textContent = "Aplicado!"
	boton.classList.add('is-applied')
	boton.disabled = true
  })
} 

*/