const filterUbication = document.querySelector("#filter-ubication");
const filterExperience = document.querySelector("#experience-level");
const mensaje = document.querySelector("#filter-selected-value");

function filtrarTrabajos () {
	const jobs = document.querySelectorAll(".job-listing-card");
	const selectedUbication = filterUbication.value;
	const selectedExperience = filterExperience.value;

	if (selectedUbication) {
		mensaje.textContent = `Has seleccionado: ${selectedUbication}`;
	} else {
		mensaje.textContent = "";
	}

	jobs.forEach((job) => {
		const modalidad = job.dataset.modalidad;
		const experience = job.dataset.nivel;
		//opcion 2, funciona igual
		//const modalidad = job.getAttribute('data-modalidad')

		if ((selectedUbication === "" || selectedUbication === modalidad) && 
		(selectedExperience === "" || selectedExperience === experience )
		){
			job.style.display = "flex";
		} else {
			job.style.display = "none"; //ocultamos
		}

        /* const isShown = selectedUbication === '' || selectedUbication === modalidad
        job.classList.toggle('is-hidden', isShown === false) */
	})
}

filterUbication.addEventListener("change", filtrarTrabajos);
filterExperience.addEventListener("change", filtrarTrabajos)