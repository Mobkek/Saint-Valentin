function changeImage() {
    document.getElementById("valentineImage").src= "C:\\Users\\User\\Downloads\\Trojanhackmdr;)\\txt\\valentine2.jpg";
    document.getElementById("break").innerHTML = "Supaaaaaa! <3 <3 <3 <3 <3 <3 <3 <3 <3 :))))))))))))))))))))))))))))))))))))))))))))))))";
    document.getElementById("Oui").remove();
    document.getElementById("Non").remove();
    
}
let x = 0;
let y = 0;
let z = 0;

function growbutton() { 
    var button = document.getElementById("Oui");
    
    x += 150;
    y += 60;
    z += 20; 
    
    button.style.width = x + "px";
    button.style.height = y + "px";
    button.style.fontSize = z + "px";
}