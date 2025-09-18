const form = document.querySelector('form');

form.addEventListener('submit', (e) => {
    e.preventDefault();
    const height = parseInt(document.querySelector('#height').value)
    const weight = parseInt(document.querySelector('#weight').value)
    const result = document.querySelector('#results')
    if (height == '' || height < 0 || isNaN(height)) {
        result.innerHTML = "Enter a valid height"
    }
    else if (weight == '' || weight < 0 || isNaN(weight)) {
        result.innerHTML = "Enter a valid height"
    } else {
        const bmi = (weight / ((height * height) / 10000)).toFixed(2);
        //show the result
        result.innerHTML = `${bmi}`
        const newDiv = document.createElement('div')
        if (bmi < 18.6) {
            newDiv.textContent = 'underweight'
        } else if (bmi < 24.9) {
            newDiv.textContent = 'Normal';
        } else if (bmi < 29.9) {
            newDiv.textContent = 'Overweight';
        } else {
            newDiv.textContent = 'Obese';
        }

        result.appendChild(newDiv)
    }
})