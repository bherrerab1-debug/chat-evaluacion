const token = localStorage.getItem("token");
const username = localStorage.getItem("username");

if (!token) {
    window.location.href = "index.html";
}

const form = document.getElementById("messageForm");

form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const mensaje = document.getElementById("mensaje").value;

    try {
        const response = await fetch("https://backcvbgtmdesa.azurewebsites.net/api/Mensajes", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            },
            body: JSON.stringify({
                Cod_Sala: 0,
                Login_Emisor: username,
                Contenido: mensaje
            })
        });

        if (!response.ok) throw new Error("Error al enviar mensaje");

        document.getElementById("mensaje").value = "";
        cargarMensajes();

    } catch (err) {
        console.error(err);
    }
});

function mostrarMensajes(mensajes) {
    const lista = document.getElementById("listaMensajes");
    lista.innerHTML = "";

    mensajes.forEach(m => {
        const li = document.createElement("li");
        
        // Si el mensaje lo enviaste tú, dale una clase especial "own-message"
        if(m.login_Emisor === username || m.Login_Emisor === username) {
            li.classList.add("own-message");
        }

        // Validamos minúsculas/mayúsculas por variaciones de la API
        const emisor = m.login_Emisor || m.Login_Emisor || "Anónimo";
        const contenido = m.contenido || m.Contenido || "";

        li.innerHTML = `<strong>${emisor}:</strong> ${contenido}`;
        lista.appendChild(li);
    });

    // Auto-scroll al último mensaje recibido
    const container = document.querySelector(".messages-container");
    container.scrollTop = container.scrollHeight;
}

// NOTA: Para cumplir al 100% la Serie III deberás modificar este fetch hacia tu propio backend conectado a SQL Server
async function cargarMensajes() {
    try {
        const response = await fetch("https://backcvbgtmdesa.azurewebsites.net/api/Mensajes", {
            headers: {
                "Authorization": `Bearer ${token}`
            }
        });

        const data = await response.json();
        mostrarMensajes(data);

    } catch (error) {
        console.error(error);
    }
}

// Polling automático cada 3 segundos para ver mensajes nuevos en tiempo real
setInterval(cargarMensajes, 3000);
cargarMensajes();