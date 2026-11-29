const loginForm = document.querySelector('.form')
loginForm.addEventListener('submit', function (e) {
    e.preventDefault()
    if (localStorage.getItem('email') == e.target.children[0].value && localStorage.getItem('password') == e.target.children[1].value) {
        alert('Succes')
        loginForm.setAttribute('action', './home.html')
        loginForm.submit()
    }
    else {
        alert('Error. Pelase try again')
        loginForm.reset()
    }
}
)