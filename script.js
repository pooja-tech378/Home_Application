function showSection(id){
    document.querySelectorAll('.section').forEach(sec=>{
        sec.classList.remove('active');
    });
    document.getElementById(id).classList.add('active');
    document.querySelectorAll('.menu-item').forEach(item=>{
        item.classList.remove('active');
    });
    event.target.classList.add('active');
}
function toggleDarkMode(){
    document.body.classList.toggle('dark');
}
function buyitem(productName){
            alert(productName +  "added to cart!");
        }