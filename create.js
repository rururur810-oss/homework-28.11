const createForm = document.querySelector('.form')
createForm.addEventListener('submit', function(e){
    e.preventDefault()
    localStorage.setItem('name',e.target.children[0].value)
    localStorage.setItem('email', e.target.children[1].value)
    localStorage.setItem('password', e.target.children[2].value)
    alert('Succes')
    createForm.submit()
})
