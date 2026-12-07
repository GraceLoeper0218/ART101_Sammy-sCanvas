let currentColor = $("#picker").val();
$("#picker").on("input", function(){
    currentColor = this.value;
});


$("#canvas").click(function (event) {
    // Convert page coordinates to coordinates inside this area.
    let x = event.pageX - $("#canvas").offset().left;
    let y = event.pageY - $("#canvas").offset().top;
    console.log(x,y, currentColor)
    // Create a new mark for every click, keeping the earlier marks.
    let mark = $("<div class='mark'></div>");
    mark.css("left", x);
    mark.css("top", y);
    mark.css("background", currentColor);
    if (currentShape === "square"){
    mark.css("border-radius","0");
}
    $("#canvas").append(mark);
});
$("#clear").click(function (){
    $("#canvas .mark").remove();
});
$("#undo").click(function (){
    $("#canvas .mark").last().remove();
});
let currentShape = "circle";
$("#shape1").click(function(){ currentShape = "square";});
$("#shape2").click(function(){ currentShape = "circle";});
html2canvas(document.querySelector("#capture")).then(canvas => {
    document.body.appendChild(canvas)
});

