

var colorbox = document.getElementById("colorbox")
var changebtn = document.getElementById("changebtn")
var copybtn = document.getElementById("copybtn")


function getrandomcolor() {
    return "#" + Math.floor(Math.random() * 16777215).toString(16);
}


// add event click

changebtn.addEventListener("click" , function() {
    var randomcolor = getrandomcolor()
    colorbox.style.backgroundColor = randomcolor;
    colorbox.innerHTML = randomcolor;
    colorbox.style.boxShadow = "0px 4px 24px" + randomcolor;
})


document.addEventListener("DOMContentLoaded", function () {
    var randomcolor = getrandomcolor();
    colorbox.style.backgroundColor = randomcolor;
    colorbox.innerHTML = randomcolor;
    colorbox.style.boxShadow = "0px 4px 24px" + randomcolor;
});

// copy color code

copybtn.addEventListener("click", function () {
    var colorText = colorbox.innerHTML;
    navigator.clipboard
    .writeText(colorText)
    .then(function () {
      // Set message dynamically
        document.getElementById("toastBody").textContent =
        "Color copied: " + colorText;

      // Initialize and show toast
        var toastElement = document.getElementById("copyToast");
        var toast = new bootstrap.Toast(toastElement);
        toast.show();
    })
    .catch(function (err) {
        console.error("Failed to copy: ", err);
    });
});
