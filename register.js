$(document).ready(function () {
    $("#registerBtn").click(function () {
        const $fullName = $("#fullName");
        const $idNumber = $("#idNumber");
        const $email = $("#email");
        const $username = $("#username");
        const $password = $("#password");
        const $confirmPassword = $("#confirmPassword");

        const fullName = $fullName.val().trim();
        const idNumber = $idNumber.val().trim();
        const email = $email.val().trim();
        const username = $username.val().trim();
        const password = $password.val().trim();
        const confirmPassword = $confirmPassword.val().trim();
        const userType = $("input[name='userType']:checked").val();

        // Remove error classes
        $fullName.removeClass("error");
        $idNumber.removeClass("error");
        $email.removeClass("error");
        $username.removeClass("error");
        $password.removeClass("error");
        $confirmPassword.removeClass("error");

        let hasError = false;

        // Validation
        if (fullName === "") {
            $fullName.addClass("error");
            hasError = true;
        }

        if (idNumber === "") {
            $idNumber.addClass("error");
            hasError = true;
        }

        if (email === "" || !email.includes("@")) {
            $email.addClass("error");
            hasError = true;
        }

        if (username === "") {
            $username.addClass("error");
            hasError = true;
        }

        if (password === "" || password.length < 6) {
            $password.addClass("error");
            hasError = true;
        }

        if (confirmPassword === "" || password !== confirmPassword) {
            $confirmPassword.addClass("error");
            hasError = true;
        }

        if (hasError) return;

        // Store registration data (in a real application, this would be sent to a server)
        const userData = {
            fullName: fullName,
            idNumber: idNumber,
            email: email,
            username: username,
            userType: userType,
            registeredAt: new Date().toISOString()
        };

        // Store in localStorage (for demo purposes)
        localStorage.setItem("registeredUser", JSON.stringify(userData));
        localStorage.setItem("userType", userType);

        // Redirect to login page (removed alert)
        window.location.href = "index.html";
    });
});

