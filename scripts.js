
window.onscroll = function() {
    const button = document.querySelector('.btn-top');
    if (document.body.scrollTop > 200 || document.documentElement.scrollTop > 200) {
        button.classList.add('show');
    } else {
        button.classList.remove('show');
    }
};


function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
}


function startTutorial() {
    const button = document.querySelector('.btn-start');
    button.classList.add('fade-out');
    setTimeout(() => {
        window.location.href = "#tutorial"; 
    }, 400); 
}
