const regEx =/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*])[A-Za-z\d!@#$%^&*]{6,10}$/

const myform = document.querySelector(".myform")
const message = document.querySelector(".message")
myform.addEventListener("submit", (e) => {
	e.preventDefault()
	const text = myform.noddichmo.value
	const result = regEx.test(text)

	if (result) {
		message.textContent = "Testdan otdi"
		message.style.color = "green"
	}

	else {
		message.textContent = "Testdan otmadi"
		message.style.color = "red"
	}

})