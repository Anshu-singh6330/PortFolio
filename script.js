//toogle icon navbar
let menuIcon = document.querySelector('#menu-icon');
let navbar = document.querySelector('#navbar');
menuIcon.onclick = () => {
    menuIcon.classList.toogle('bx-x');
    navbar.classList.toggle('active');
}



//scroll section

let section = document.querySelectorAll('section');
let navLinks = document.querySelectorAll('header nav a');


window.onscroll = () => {
    section.forEach(sec => {
        let top = window.scrollY;
        let offset = sec.offsetTop - 100;
        let height = sec.offsetHeight;
        let id  = sec.getAttribute('id');
        if(top>= offset && top < offset + height) {

            navLinks.forEach(links => {
                links.classList.remove('active');
                document.querySelector('header nav a[href*=' + id + ']')
            });
        }
    });

    //sticky header
let header = document.querySelector('header');
    Headers.classList.toggle('sticky', window.scrollY > 100);


    menuIcon.classList.remove('bx-x');
    navbar.classList.remove('navbar');

    let footer = document.querySelector('footer');

    footer.classList.toggle('show-animation', this.innerHeight + this.scrollY >= document.scrollingElement.scrollHeight);1
}

