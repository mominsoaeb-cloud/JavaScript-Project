function colorFunction() {
    const color = document.getElementById("color-input").value.trim().toLowerCase();
    let message;

    switch (color) {
        case "red":
            message = "Red is a warm color.";
            break;
        case "blue":
            message = "Blue is a cool color.";
            break;
        case "green":
            message = "Green represents nature.";
            break;
        case "yellow":
            message = "Yellow is a bright, cheerful color.";
            break;
        default:
            message = "Please enter Red, Blue, Green, or Yellow.";
    }

    document.getElementById("output").textContent = message;
}

function Sport_Function() {
    var Sport_output;
    var Sports = document.getElementById("Sport_Input").value;
    var Sport_String = " is a great Sports!";
    switch(Sports) {
        case "Cricket" :
            Sport_output = "Cricket" + Sport_String;
        break;
        case "Football" :
            Sport_output = "Football" + Sport_String;
        break;
        case "Hockey" :
            Sport_output = "Hockey" + Sport_String;
        break;
        case "Tennis" :
            Sport_output = "Tennis" + Sport_String;
        break;
        case "Badminton" :
            Sport_output = "Badminton" + Sport_String;
        break;
        case "Rugby" :
            Sport_output = "Rugby" + Sport_String;
        break;
        case "Basketball" : 
            Sport_output = "Basketball" + Sport_String;
        break;
        default:
        Sport_output = "Please enter a sport exactly as written on the above list.";
    }
    document.getElementById("output").innerHTML = Sport_output;
};


function Hello_World_Function() {
    var A = document.getElementsByClassName("Click");
    A[0].innerHTML = "The text has changed!";
}


function Draw_Color_Canvas() {
    var canvas = document.getElementById("ID_Name");
    var context = canvas.getContext("2d");
    var colors = ["#ff6347", "#ffd700", "#32cd32", "#4169e1", "#800080"];

    context.clearRect(0, 0, canvas.width, canvas.height);

    colors.forEach(function(color, index) {
        context.fillStyle = color;
        context.fillRect(index * 100, 0, 100, canvas.height);
    });

    context.fillStyle = "#ffffff";
    context.font = "24px Arial";
    context.textAlign = "center";
    context.fillText("Different Colors", canvas.width / 2, canvas.height / 2);
}