   function appendToResult(value) {
    document.getElementById('result').value += value;
}

function clearResult() {
    document.getElementById('result').value = '';
}

function calculateResult() {
    const resultField = document.getElementById('result');
    try {
        resultField.value = eval(resultField.value);
    } catch (error) {
        resultField.value = 'خطأ';
    }
}

  const sentence='Aya Shriteh';

let index = 0;
        const outputElement = document.getElementById('output');

        const intervalId = setInterval(() => {
            if (index < sentence.length) {
                outputElement.textContent += sentence[index];
                index++;
                
            } else {
                clearInterval(intervalId);}
        },400)
       
        
const button = document.getElementById('toggleButton');
        let isNight = false;

        button.addEventListener('click', () => {
            isNight = !isNight; 
            document.body.classList.toggle('night', isNight); 
            button.textContent = isNight ? '🌙 ' : '🔆'; 
        });