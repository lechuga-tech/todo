// Dashboard: Cargar y mostrar citas en tiempo real

async function cargarDatos() {
  try {
    // Cargar citas
    const resCitas = await fetch("/api/citas");
    const dataCitas = await resCitas.json();

    if (!dataCitas.exito) {
      console.error("Error citas:", dataCitas.error);
      return;
    }

    const citas = dataCitas.citas || [];

    // Calcular estadísticas
    const hoy = new Date().toISOString().slice(0, 10);
    const citasHoy = citas.filter((c) => {
      const fechaCita = new Date(c.fechaCita).toISOString().slice(0, 10);
      return fechaCita === hoy;
    });

    const ingresosHoy = citasHoy.reduce((sum, c) => sum + (c.precio || 0), 0);
    const totalIngresos = citas.reduce((sum, c) => sum + (c.precio || 0), 0);

    // Actualizar stats
    document.getElementById("citas-hoy").textContent = citasHoy.length;
    document.getElementById("ingresos-hoy").textContent = `€${ingresosHoy}`;
    document.getElementById("total-citas").textContent = citas.length;
    document.getElementById("total-llamadas").textContent = "0"; // Placeholder

    // Actualizar tabla
    const tbody = document.querySelector(".citas-tbody");
    tbody.innerHTML = "";

    if (citas.length === 0) {
      tbody.innerHTML =
        '<tr><td colspan="7" style="text-align: center; padding: 30px; color: #999;">Sin citas aún</td></tr>';
      return;
    }

    // Ordenar por fecha y mostrar
    citas.sort((a, b) => new Date(a.fechaCita) - new Date(b.fechaCita));

    citas.slice(0, 20).forEach((cita) => {
      const fechaObj = new Date(cita.fechaCita);
      const fecha = fechaObj.toLocaleDateString("es-ES");
      const hora = fechaObj.toLocaleTimeString("es-ES", {
        hour: "2-digit",
        minute: "2-digit",
      });

      const canal =
        cita.canalOrigen === "llamada"
          ? "☎️"
          : cita.canalOrigen === "whatsapp"
            ? "📱"
            : "🌐";
      const estado = cita.estado || "confirmada";
      const badgeClass =
        estado === "confirmada"
          ? "confirmada"
          : estado === "cancelada"
            ? "cancelada"
            : "pendiente";

      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td>${fecha}</td>
        <td>${hora}</td>
        <td>${cita.nombreCliente || "Sin nombre"}</td>
        <td>${cita.telefonoCliente || "-"}</td>
        <td>${cita.servicio || "-"}</td>
        <td>${canal}</td>
        <td><span class="badge ${badgeClass}">${estado.charAt(0).toUpperCase() + estado.slice(1)}</span></td>
      `;
      tbody.appendChild(tr);
    });

    // Actualizar timestamp
    const now = new Date().toLocaleTimeString("es-ES", {
      hour: "2-digit",
      minute: "2-digit",
    });
    document.getElementById("last-update").textContent =
      `Última actualización: ${now}`;
  } catch (err) {
    console.error("Error cargando dashboard:", err);
  }
}

// Cargar al iniciar
document.addEventListener("DOMContentLoaded", () => {
  cargarDatos();
  // Recargar cada 15 segundos
  setInterval(cargarDatos, 15000);
});

// Navegar entre secciones (placeholder)
document.querySelectorAll(".nav-item").forEach((item) => {
  item.addEventListener("click", (e) => {
    e.preventDefault();
    document
      .querySelectorAll(".nav-item")
      .forEach((i) => i.classList.remove("active"));
    item.classList.add("active");
  });
});

// Logout
function logout() {
  if (confirm("¿Desconectar?")) {
    window.location.href = "/";
  }
}

document.querySelector(".btn-logout").addEventListener("click", logout);
