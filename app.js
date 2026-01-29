function reverse() {
    let matn = document.getElementById("text").value.trim();
    let matn2 = "";
    for(let i = matn.length-1; i>=0; i--)
    {
        matn2+=matn[i];
        console.log(matn2);
        
        document.getElementById("output").innerHTML = matn2;
    
    }
}