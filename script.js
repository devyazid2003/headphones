let nextButton = document.getElementById('next');
let prevButton = document.getElementById('prev');
let backButton = document.getElementById('back');
let seeMoreButton = document.querySelectorAll('.seeMore');
let carousel = document.querySelector('.carousel');
let listHTML = document.querySelector('.carousel .list');

nextButton.onclick = function(){
    showSlider('next');
}
prevButton.onclick = function(){
    showSlider('prev');
}


let unAcceptClick
const showSlider = (type) => {
    nextButton.style.pointerEvents = 'none';
    prevButton.style.pointerEvents = 'none';


    carousel.classList.remove('prev', 'next');
    let items = document.querySelectorAll('.carousel .list .item');
    if(type === 'next'){
        listHTML.appendChild(items[0]);
        carousel.classList.add('next');
    }else{
        let positionLast = items.length -1;
        listHTML.prepend(items[positionLast]);
        carousel.classList.add('prev');
    }

    clearTimeout(unAcceptClick);
    unAcceptClick = setTimeout(() => {
        nextButton.style.pointerEvents = 'auto';
        prevButton.style.pointerEvents = 'auto';
    }, 2000);
}

seeMoreButton.forEach(button => {
    button.onclick = function(){
        carousel.classList.add('showDetail');
    }
})

backButton.onclick = function(){
    carousel.classList.remove('showDetail')
}


//scroll down
document.querySelector('.scroll-down').addEventListener('click', function () {
    window.scrollTo({
      top: document.body.scrollHeight,
      behavior: 'smooth'
    });
  });


//darkmode
/** 
const toggle = document.querySelector('.dark');
const body = document.querySelector('body');

toggle.addEventListener('click', function(){
    body.style.background = 'black';
    body.style.color = 'white';
    body.style.transition = '1s'
})

**/

const themeToggleBtn = document.getElementById('theme-toggle');
const darkIcon = document.getElementById('theme-toggle-dark-icon');
const lightIcon = document.getElementById('theme-toggle-light-icon');

// Check stored theme preference
if (localStorage.getItem('theme') === 'dark') {
  document.body.classList.add('dark');
  darkIcon.classList.add('hidden');
  lightIcon.classList.remove('hidden');
} else {
  lightIcon.classList.add('hidden');
  darkIcon.classList.remove('hidden');
}

// Toggle theme on button click
themeToggleBtn.addEventListener('click', () => {
  document.body.classList.toggle('dark');

  if (document.body.classList.contains('dark')) {
    localStorage.setItem('theme', 'dark');
    darkIcon.classList.add('hidden');
    lightIcon.classList.remove('hidden');
  } else {
    localStorage.setItem('theme', 'light');
    lightIcon.classList.add('hidden');
    darkIcon.classList.remove('hidden');
  }
});


/**sign in page
const container = document.querySelector('.container');
const registerBtn = document.querySelector('.register-btn');
const loginBtn = document.querySelector('.login-btn');

registerBtn.addEventListener('click', () => {
    container.classList.add('active');
});

loginBtn.addEventListener('click', () => {
    container.classList.remove('active');
});**/


const sideBar = document.querySelector('.sidebar');
const menu = document.querySelector('.menu-icon');
const close = document.querySelector('.close-icon');


menu.addEventListener('click', function(){
    sideBar.classList.remove("close-sidebar")
    sideBar.classList.add("open-sidebar")

})

close.addEventListener('click', function(){
    sideBar.classList.remove("open-sidebar")
    sideBar.classList.add("close-sidebar")
})







