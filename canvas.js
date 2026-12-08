let currentColor = $("#picker").val();
let currentShape = "circle";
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

$("#shape1").click(function(){ currentShape = "square";});
$("#shape2").click(function(){ currentShape = "circle";});
$("#save").click(function(){
    html2canvas(document.querySelector("#canvas"),{
        backgroundColor: "#f7f7f5",
        scale: 2
    }).then(function(canvas){
        let link = document.createElement("a");
        link.download = "my-art.png";
        link.href = canvas.toDataURL("image/png");
        link.click();
    });
});