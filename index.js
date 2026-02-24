/*
1 meter = 3.281 feet
1 liter = 0.264 gallon
1 kilogram = 2.204 pound
*/
const numIn = document.getElementById("num-input")
const length = document.getElementById("Length")
const volume = document.getElementById("Volume")
const mass = document.getElementById("Mass")
const conBtn = document.getElementById("convert-btn")


conBtn.addEventListener("click", function() {
    let value = numIn.value
    if (isNaN(value)) {
        alert("Must input numbers")
    } else if (value <= 0) {
        alert("Must input numbers higher than 0")
    } else {
        if (value <= 1) {
            length.textContent = `${value} meter = ${(value * 3.281).toFixed(3)} feet | 
            ${value} foot = ${(value / 3.281).toFixed(3)} meter`
            
            volume.textContent = `${value} liter = ${(value * 0.264).toFixed(3)} gallon | 
            ${value} gallon = ${(value / 0.264).toFixed(3)} liters`
            
            mass.textContent = `${value} kilogram = ${(value * 2.204).toFixed(3)} pounds | 
            ${value} pound = ${(value / 2.204).toFixed(3)} kilogram`
        } else {
            length.textContent = `${value} meters = ${(value * 3.281).toFixed(3)} feet | 
            ${value} feet = ${(value / 3.281).toFixed(3)} meters`
            
            volume.textContent = `${value} liters = ${(value * 0.264).toFixed(3)} gallons | 
            ${value} gallons = ${(value / 0.264).toFixed(3)} liters`
            
            mass.textContent = `${value} kilograms = ${(value * 2.204).toFixed(3)} pounds | 
            ${value} pounds = ${(value / 2.204).toFixed(3)} kilograms`
        }
        
    }
})



getValue()