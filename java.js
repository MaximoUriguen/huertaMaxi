

import { initializeApp } from "https://www.gstatic.com/firebasejs/12.4.0/firebase-app.js";
import { getDatabase, ref, onValue } from "https://www.gstatic.com/firebasejs/12.4.0/firebase-database.js";


const firebaseConfig = {
    apiKey: "AIzaSyCrB4xgCBRmpujDcvOOihSVZ6MIFOPE56M",
    authDomain: "proyectoclase1-2025.firebaseapp.com",
    databaseURL: "https://huertamaxi2025-default-rtdb.firebaseio.com",
    projectId: "proyectoclase1-2025",
    storageBucket: "proyectoclase1-2025.firebasestorage.app",
    messagingSenderId: "822869341917",
    appId: "1:822869341917:web:8d4d76a6493df78963cd34"
};


const app = initializeApp(firebaseConfig);
const db = getDatabase(app);


const refDatos = ref(db, '/');


function actualizarBarra(valor, maxValor, elementoFill) {
    const porcentaje = (valor / maxValor) * 100;
    const porcentajeLimitado = Math.min(Math.max(porcentaje, 0), 100);
    elementoFill.style.height = porcentajeLimitado + '%';
}


onValue(refDatos, (snapshot) => {
    console.log('📥 Datos recibidos desde Firebase:', snapshot.val());
    console.log('📊 Tipo de datos:', typeof snapshot.val());
    
    const datos = snapshot.val();

    if (datos) {
        console.log('✅ Datos encontrados:');
        console.log('   - temperatura:', datos.temperatura);
        console.log('   - humedadAire:', datos.humedadAire);
        console.log('   - humedadSuelo:', datos.humedadSuelo);
     
        if (datos.temperatura !== undefined) {
            const temp = parseFloat(datos.temperatura);
            document.querySelector('#temperatura .number').textContent = temp.toFixed(1);
            
            
            actualizarBarra(temp, 50, document.getElementById('tempFill'));
        } else {
            document.querySelector('#temperatura .number').textContent = '--';
        }

        if (datos.humedadAire !== undefined) {
            const humAire = parseFloat(datos.humedadAire);
            const numberElement = document.querySelector('#humedadAire .number');
            if (numberElement) {
                numberElement.textContent = humAire.toFixed(1);
            }
            
           
            const fillElement = document.getElementById('humAireFill');
            if (fillElement) {
                actualizarBarra(humAire, 100, fillElement);
            }
        } else {
            const numberElement = document.querySelector('#humedadAire .number');
            if (numberElement) {
                numberElement.textContent = '--';
            }
        }

      
        if (datos.humedadSuelo !== undefined) {
            const humSuelo = parseInt(datos.humedadSuelo);
            document.querySelector('#humedadSuelo .number').textContent = humSuelo;
            
           
            actualizarBarra(humSuelo, 100, document.getElementById('humSueloFill'));
        } else {
            document.querySelector('#humedadSuelo .number').textContent = '--';
        }

        document.getElementById('status').textContent = '✅ Conectado';
        document.getElementById('status').className = 'status conectado';

        const ahora = new Date().toLocaleString('es-AR', {
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            day: '2-digit',
            month: '2-digit',
            year: 'numeric'
        });

        document.getElementById('ultimaActualizacion').textContent = 
            `Última actualización: ${ahora}`;
        
        document.getElementById('estadoSensores').textContent = 
            'Sensores: Operando correctamente';

        console.log('✅ Dashboard actualizado correctamente');

    } else {
       
        console.warn('⚠️ Firebase está vacía o sin datos');
        
        document.getElementById('status').textContent = '⚠️ Sin datos';
        document.getElementById('status').className = 'status desconectado';
        
        document.getElementById('estadoSensores').textContent = 
            'Sensores: Esperando datos del Arduino...';
    }

}, (error) => {
   
    console.error('❌ Error al conectar con Firebase:', error);
    
    document.getElementById('status').textContent = '❌ Error de conexión';
    document.getElementById('status').className = 'status desconectado';
    
    document.getElementById('estadoSensores').textContent = 
        `Error: ${error.message}`;
});

console.log('🚀 Dashboard iniciado. Escuchando cambios en Firebase...');
console.log('📡 Base de datos:', firebaseConfig.databaseURL);