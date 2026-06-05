/* --- RESET Y ESTILOS GENERALES --- */
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    font-family: 'Arial', sans-serif;
}

body {
    background-color: #0F172A; /* Azul muy oscuro */
    color: #F8FAFC; /* Texto blanco */
    line-height: 1.6;
}

a { text-decoration: none; }
ul { list-style: none; }

/* --- MENÚ DE NAVEGACIÓN --- */
.menu-principal {
    background-color: #1E293B; /* Fondo menú */
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 15px 40px;
    border-bottom: 3px solid #EAB308; /* Línea dorada */
    position: sticky;
    top: 0;
    z-index: 100;
}

.logo {
    font-size: 22px;
    font-weight: bold;
    color: #EAB308; /* Dorado */
}

.enlaces-menu {
    display: flex;
    gap: 30px;
}

.enlaces-menu a {
    color: #CBD5E1;
    font-weight: 500;
    padding: 8px 0;
    transition: 0.3s;
}

.enlaces-menu a:hover, .enlaces-menu a.activo {
    color: #EAB308;
    border-bottom: 2px solid #EAB308;
}

/* --- CABECERA PRINCIPAL --- */
.cabecera {
    background: linear-gradient(rgba(15, 23, 42, 0.9), rgba(15, 23, 42, 0.9)), url('');
    height: 85vh;
    display: flex;
    align-items: center;
    justify-content: center;
    text-align: center;
    padding: 20px;
}

.contenido-cabecera h1 {
    font-size: 50px;
    color: #F1F5F9;
    margin-bottom: 20px;
}

.contenido-cabecera h1 span {
    color: #EAB308; /* Dorado */
}

.contenido-cabecera p {
    font-size: 18px;
    max-width: 800px;
    margin: 0 auto 30px;
    color: #CBD5E1;
}

.datos-mundial {
    display: flex;
    justify-content: center;
    gap: 25px;
    margin-bottom: 30px;
    flex-wrap: wrap;
}

.dato {
    background-color: #334155;
    padding: 10px 20px;
    border-radius: 6px;
    border-left: 4px solid #EAB308;
    font-weight: bold;
}

#boton-tiempo {
    background-color: #EAB308;
    color: #000;
    border: none;
    padding: 12px 25px;
    font-size: 16px;
    font-weight: bold;
    border-radius: 6px;
    cursor: pointer;
    margin-bottom: 20px;
}

#boton-tiempo:hover {
    background-color: #F59E0B;
}

.contador-grande {
    font-size: 45px;
    font-weight: bold;
    color: #EAB308;
    background-color: #1E293B;
    display: inline-block;
    padding: 10px 30px;
    border-radius: 8px;
    border: 2px solid #EAB308;
    letter-spacing: 3px;
}

/* --- SECCIÓN TARJETAS --- */
.seccion-contenido {
    background-color: #1E293B;
    padding: 60px 40px;
}

.seccion-contenido h2 {
    text-align: center;
    color: #F1F5F9;
    font-size: 35px;
    margin-bottom: 40px;
}

.tarjetas-contenedor {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: 30px;
    max-width: 1200px;
    margin: 0 auto;
}

.tarjeta {
    background-color: #0F172A;
    padding: 30px;
    border-radius: 12px;
    text-align: center;
    border: 1px solid #334155;
    transition: 0.4s;
}

.tarjeta:hover {
    transform: translateY(-10px);
    border-color: #EAB308;
    box-shadow: 0 8px 20px rgba(234, 179, 8, 0.15);
}

.icono-tarjeta {
    font-size: 50px;
    margin-bottom: 15px;
}

.tarjeta h3 {
    color: #F1F5F9;
    margin-bottom: 15px;
}

.tarjeta p {
    color: #94A3B8;
    margin-bottom: 20px;
}

.boton-tarjeta {
    color: #EAB308;
    font-weight: bold;
    border-bottom: 1px solid transparent;
}

.boton-tarjeta:hover {
    border-bottom: 1px solid #EAB308;
}

/* --- PÁGINAS INTERNAS --- */
.pagina-titulo {
    text-align: center;
    padding: 50px 20px;
    background-color: #1E293B;
    border-bottom: 2px solid #334155;
}

.pagina-titulo h1 {
    color: #EAB308;
    font-size: 40px;
    margin-bottom: 10px;
}

/* --- SEDES --- */
.contenedor-paises {
    max-width: 1100px;
    margin: 40px auto;
    padding: 0 20px;
}

.pais-card {
    background-color: #1E293B;
    padding: 30px;
    margin-bottom: 25px;
    border-radius: 10px;
    border-left: 5px solid;
}

.pais-card.mexico { border-color: #006847; }
.pais-card.usa { border-color: #B22234; }
.pais-card.canada { border-color: #FF0000; }

.pais-card .bandera { font-size: 40px; }
.pais-card h2 { display: inline-block; margin-right: 15px; }
.etiqueta {
    background-color: #EAB308;
    color: #000;
    padding: 3px 10px;
    border-radius: 4px;
    font-size: 14px;
    font-weight: bold;
}

/* --- CALENDARIO --- */
.contenedor-calendario {
    max-width: 900px;
    margin: 40px auto;
    padding: 0 20px;
}

.bloque-fase {
    background-color: #1E293B;
    padding: 25px;
    margin-bottom: 25px;
    border-radius: 10px;
}

.bloque-fase.final { border: 2px solid #EAB308; }

.partido {
    background-color: #0F172A;
    padding: 15px;
    margin: 15px 0;
    border-radius: 6px;
}

.fecha { font-weight: bold; color: #EAB308; }
.equipos {
    font-size: 20px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin: 8px 0;
}

.vs { color: #EF4444; font-weight: bold; }
.lugar { font-size: 14px; color: #94A3B8; }

/* --- JUGADORES --- */
.contenedor-jugadores {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: 25px;
    max-width: 1100px;
    margin: 40px auto;
    padding: 0 20px;
}

.jugador-card {
    background-color: #1E293B;
    border-radius: 12px;
    padding: 20px;
    text-align: center;
    border: 1px solid #334155;
}

.foto-jugador {
    width: 80px;
    height: 80px;
    background-color: #0F172A;
    border-radius: 50%;
    margin: 0 auto 15px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 30px;
}

.jugador-card h2 { font-size: 20px; margin-bottom: 5px; }
.pais { color: #EAB308; font-weight: bold; margin-bottom: 5px; }
.posicion { color: #94A3B8; font-size: 14px; margin-bottom: 10px; }

/* --- PIE DE PÁGINA --- */
.pie {
    background-color: #0F172A;
    text-align: center;
    padding: 20px;
    border-top: 3px solid #EAB308;
    color: #94A3B8;
}