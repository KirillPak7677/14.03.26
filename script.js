const panels = document.querySelectorAll('panel')


for (let i = 0; i < panels.length; i++) {
    panels[i].addEvenListner('click', function(event) {

        event.target.classList.add('active')
    })
}

function removeActiveClasses () {
    for (let i = 0; i < panels,length; i++) {
        panels[i].classList.remove('active')
    }
}











