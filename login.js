$(document).ready(function () {
    $("#loginBtn").click(function () {

        const $idField = $("#idInput");
        const $passField = $("#passInput");

        const id = $idField.val().trim();
        const password = $passField.val().trim();
        const userType = $("input[name='userType']:checked").val();

       
        $idField.removeClass("error");
        $passField.removeClass("error");

        let hasError = false;

        if (id === "") {
            $idField.addClass("error");
            hasError = true;
        }

        if (password === "") {
            $passField.addClass("error");
            hasError = true;
        }

        if (hasError) return;

        // Store user type in localStorage for role-based access control
        localStorage.setItem("userType", userType);
        localStorage.setItem("isLoggedIn", "true");
        
        // Redirect to home page after login (removed alert)
        window.location.href = "home.html";
    });
});
