function showSection(id){

    let pages = document.querySelectorAll(".page")
    
    pages.forEach(page=>{
    page.classList.add("hidden")
    })
    
    document.getElementById(id).classList.remove("hidden")
    
    }