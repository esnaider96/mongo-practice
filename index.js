require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');

// Conexión a mi arepera digital con la gran ayuda de MongoDB Atlas:
mongoose.connect(process.env.MONGODB_URI, { 
    useNewUrlParser: true, 
    useUnifiedTopology: true 
})
.then(() => console.log('¡Te encuentras conectado a la arepera digital venezolana E.M.! 🇻🇪. Listo para atenderte.'))
.catch(err => console.error('¡Ay vaina! Error conectando:', err));

// Mi función principal con sabor venezolano:
async function runVenezuelanApp() {
    try {
        // Limpiar la mesa antes de servir, es opcional, solo para el desarrollo:
        await User.deleteMany();
        console.log('¡La mesa está limpia! listos para empezar.');

        // Crear un buen usuario venezolano, amante de las arepas:
        const usuarioEsnaider = new User({
            nombre: 'Esnaider Monterrosa',
            correo: 'esnaidermonterrosa96@gmail.com',
            edad: 28,
            arepaFavorita: 'Reina Pepiada',
            cedula: 'V-25417024'
        });

        // Guardar el usuario en la base de datos:
        await usuarioEsnaider.save();
        console.log('¡Primer venezolano guardado con éxito!');

        // Saludar al usuario:
        usuarioEsnaider.saludar();

        // Crear otro usuario venezolano:
        const usuarioJovanny = await User.create({
            nombre: 'Jovanny Monterrosa',
            correo: 'jovannymonte01@gmail.com',
            edad: 54,
            arepaFavorita: 'Pabellón Criollo',
            cedula: 'V-24774507'
        });

        // Ahora consultar todos los usuarios en la base de datos:
        const TodosLosUsuarios = await User.find();
        console.log('\n=== Listado de Venezolanos Ejemplares ===');
        console.log(TodosLosUsuarios);

        // Versión mucho más bonita:
        console.log('\n=== Venezolanos Registrados, Formato VIP ===');
        TodosLosUsuarios.forEach((usuario, index) => {
            console.log(`${index + 1}. ${usuario.nombre} (${usuario.edad} años)`);
            console.log(`   Arepa Favorita: ${usuario.arepaFavorita}`);
            console.log(`   Cédula de Identidad: ${usuario.cedula}`);
            console.log(`   Correo Electrónico: ${usuario.correo}\n`);
        });

    } catch (error) {
        console.error('¡Ah ocurrido un error estimado, por favor, inténtalo de nuevo!:', error.message);
    } finally {
        // Luego cerrar la conexión como un buen ciudadano de nuestro país:
        mongoose.connection.close();
        console.log('\n¡Conexión cerrada estimado! hasta luego, mi amigo. ¡Y que Dios proteja a nuestro país! 🇻🇪');
    }
}

// Ejecutar la aplicación venezolana:   
runVenezuelanApp();