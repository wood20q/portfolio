const ExperienceButton = document.getElementById("experienceSelector")
const ExperienceDiv = document.getElementById("experienceDiv")
const ExperienceSelector = document.getElementById("experienceSelector")

const EducationButton = document.getElementById("educationSelector")
const EducationDiv = document.getElementById("educationDiv")
const EducationSelector = document.getElementById("educationSelector")

ExperienceButton.addEventListener("click", turnExperience)
EducationButton.addEventListener("click", turnEducation)

function turnExperience() {
  ExperienceDiv.classList.add("selected")
  ExperienceSelector.classList.add("selected")

  EducationDiv.classList.remove("selected")
  EducationSelector.classList.remove("selected")

  console.log("Clicked Experience")
}

function turnEducation() {
  ExperienceDiv.classList.remove("selected")
  ExperienceSelector.classList.remove("selected")

  EducationDiv.classList.add("selected")
  EducationSelector.classList.add("selected")

  console.log("Clicked Education")
}

document.addEventListener("DOMContentLoaded", () => {
  turnExperience()
})