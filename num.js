let cmpnum = Math.floor(Math.random() * 100) + 1;
function check(){
    let guess=document.getElementsByClassName("usip")[0].value;
    if (guess >100 || guess < 1) {
        alert("Please enter a number between 1 and 100.");
        return;
    }
    if(guess == cmpnum){
        let choice = confirm("🎉 Correct! Click OK to Play Again or Cancel to Go Back.");

        if (choice) {
            window.location.href = "num.html";
        } else {
            // Go Back
            window.location.href = "index.html";
        }

    } else if(guess < cmpnum){
        alert("It's low! Try again.");
    } else {
        alert("It's high! Try again.");
        
    }
}