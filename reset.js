$(document).ready(function () {

 
    $("#usernameBtn").click(function () { handleSearch("username"); });
    $("#emailBtn").click(function () { handleSearch("email"); });

  
    function handleSearch(type) {
        let inputField;

        if (type === "username") {
            inputField = document.getElementById("usernameInput");
        } else {
            inputField = document.getElementById("emailInput");
        }

        const value = inputField.value.trim();

       
        $(inputField).removeClass("input-error");

        if (value === "") {
            $(inputField).addClass("input-error");
            return;
        }

        // Search functionality (alert removed)
    }
});
