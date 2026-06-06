const form = document.getElementById("loginForm");

form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    try {
        const response = await fetch("https://backcvbgtmdesa.azurewebsites.net/api/login/authenticate", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                Username: username,
                Password: password
            })
        });

        const data = await response.json();

        if (!response.ok) throw new Error("Error en login");

        localStorage.setItem("token", data.token || data);
        localStorage.setItem("username", username);

        window.location.href = "chat.html";

    } catch (error) {
        document.getElementById("error").innerText = error.message;
    }
});
``