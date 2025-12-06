//generate a random color

const randomColor = function () {
    const hex = '0123456789ABCDEF';
    let color = '#';
    for (let i = 0; i < 6; i++) {
      color += hex[Math.floor(Math.random() * 16)];
    }
    return color;
  };
  
  let intervalId;
  const startChangingColor = function () {
    if (!intervalId) {
      intervalId = setInterval(changeBgColor, 1000);
    }
  
    function changeBgColor() {
      document.body.style.backgroundColor = randomColor();
    }
  };
  const stopChangingColor = function () {
    clearInterval(intervalId);
    intervalId = null;
  };
  
  document.querySelector('#start').addEventListener('click', startChangingColor);
  
  document.querySelector('#stop').addEventListener('click', stopChangingColor);




//   this is my code



// let startbutton = document.querySelector('#start')
// let stopbutton = document.querySelector('#stop')
// let interval;
// let random_color = function () {
//   let hexcode = '0123456789ABCDEF'
//   let color = '#'
//   for(let i = 0 ; i < 6 ; i++){
//     color += hexcode[Math.floor(Math.random() * 16)];
//   }
//   return color;
// };

// let start_changing_color = function () {
//    interval = setInterval( change_bg_color , 2000)
// }

// let change_bg_color = function () {
//   document.body.style.backgroundColor = random_color()
// }

// document.querySelector('#start').addEventListener('click', start_changing_color)

// let end_changing_color = function(){
//   clearInterval(interval)
// }

// document.querySelector('#stop').addEventListener('click', end_changing_color)
  
  