var prod=document.getElementById("product")
var searched=document.getElementById("search")
var list=prod.querySelectorAll("div")

searched.addEventListener("keyup",function(){
    var enteredValue = event.target.value.toUpperCase()
    for (count=0;count<list.length;count=count+1)
    {
        var productname = list[count].querySelector("p").textContent
        if(productname.toUpperCase().indexOf(enteredValue)<0)
        {
            list[count].style.display="none"
        }
        else{
            list[count].style.display="block"
        }
    }
})