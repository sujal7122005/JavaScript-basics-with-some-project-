const form = document.querySelector('form');
form.addEventListener('submit', function (e){
    e.preventDefault();

    const height = parseInt(document.querySelector('#height').value)
    const weight = parseInt(document.querySelector('#weight').value)
    const results = document.querySelector('#results')
    
    

    if (height === ' ' || height < 0 || isNaN(height)) {
        results.innerHTML = 'please enter valid height';
    }else if (weight === ' ' || weight < 0 || isNaN(weight)) {
        results.innerHTML = 'plese enter valid weight';
    }
    else{
        const bmi = (weight / ((height * height) / 10000)).toFixed(2); 
        
        results.innerHTML = `<span>your BMI is = ${bmi}</span>`
    }
    
});
const weightguide = document.querySelector('#weight-guide-1');
    
    if (bmi < 18.6) {
        weightguide.innerHTML = 'you are under weight'
    }
    else if (bmi < 24.9 && bmi > 18.6 ) {
        weightguide.innerHTML = 'your weightis normal'
    }
    else if (bmi > 24.9){
        weightguide.innerHTML = 'you are overweight'
    }
    else{
        weightguide.innerHTML = 'please try again'
    }
