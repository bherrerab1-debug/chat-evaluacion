const token = localStorage.getItem("token");
const username = localStorage.getItem("username");

// Si el usuario no tiene token, se le regresa al login obligatoriamente
if (!token) {
    window.location.href = "index.html";
}

const form = document.getElementById("messageForm");

// ==========================================
// SERIE II: Envío de Mensajes a la API Externa con Token Bearer
// ==========================================
form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const mensaje = document.getElementById("mensaje").value;

    try {
        const response = await fetch("https://backcvbgtmdesa.azurewebsites.net/api/Mensajes", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}` // Requisito crítico de seguridad
            },
            body: JSON.stringify({
                Cod_Sala: 0,
                Login_Emisor: username,
                Contenido: mensaje
            })
        });

        if (!response.ok) throw new Error("Error al enviar mensaje a la API");

        // Limpiar el campo de texto después de enviar con éxito
        document.getElementById("mensaje").value = "";
        cargarMensajes();

    } catch (err) {
        console.error("Error en Serie II:", err);
    }
});

// ==========================================
// FUNCIÓN PARA RENDERIZAR MENSAJES EN PANTALLA
// ==========================================
function mostrarMensajes(mensajes) {
    const lista = document.getElementById("listaMensajes");
    lista.innerHTML = "";

    mensajes.forEach(m => {
        const li = document.createElement("li");
        
        // Manejo flexible de mayúsculas/minúsculas según devuelva la BD
        const emisor = m.Login_Emisor || m.login_Emisor || "Anónimo";
        const contenido = m.Contenido || m.contenido || "";

        // Si el mensaje es mío, le aplica un estilo verde diferente
        if (emisor === username) {
            li.classList.add("own-message");
        }

        li.innerHTML = `<strong>${emisor}:</strong> ${contenido}`;
        lista.appendChild(li);
    });

    // Auto-scroll para ver siempre el último mensaje abajo
    const container = document.querySelector(".messages-container");
    if (container) {
        container.scrollTop = container.scrollHeight;
    }
}

// ==========================================
// SERIE III: Consulta de la BD mediante el Servidor Puente Local (Usando tu IP)
// ==========================================
async function cargarMensajes() {
    try {
        // Apunta directamente a tu máquina usando tu IP 172.20.10.4
        const response = await fetch("http://172.20.10.4:3000/api/db-mensajes");
        if (!response.ok) throw new Error("Error al obtener los datos del puente SQL");

        const data = await response.json();
        mostrarMensajes(data);
    } catch (error) {
        console.error("Error en Serie III (SQL Server):", error);
    }
}

// Configuración del Polling automático: actualiza el chat cada 3 segundos
setInterval(cargarMensajes, 3000);

// Primera carga al abrir la pantalla
cargarMensajes();