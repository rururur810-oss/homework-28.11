const locStorName = document.querySelector('.locStorName')
const locStorEmail = document.querySelector('.locStorEmail')
const locStorPassword = document.querySelector('.locStorPassword')
const deleteAnAccount = document.querySelector('.deleteAnAccount')

locStorName.textContent = localStorage.getItem('name')
locStorEmail.textContent = localStorage.getItem('email')
locStorPassword.textContent = localStorage.getItem('password')

deleteAnAccount.addEventListener('click' , function(){
    localStorage.clear()
})