const mongoose = require('mongoose');

// Nuestro esquema venezolano promedio, lo que nos define como un buen venezolano:
const userSchema = new mongoose.Schema({
    nombre: {
        type: String,
        required: [true, '¡Hola mi estimado!, te confirmo que el nombre es obligatorio, por favor, dinos ¿cómo te llamas?']
    },
    correo: {
        type: String,
        required: true,
        unique: true,
        match: [/^\S+@\S+\.\S+$/, 'Estimado, por favor indicanos tu correo electrónico valido, porque no queremos que te pierdas de nada']
    },
    edad: {
        type: Number,
        min: [18, 'Disculpa mi estimado, solo mayores de +18, por favor.'],
        max: [100, '¡Woooow estimado! ¿estás seguro que tienes esa edad?, intentalo de nuevo, por favor.']
    },
    arepaFavorita: {
        type: String,
        enum: ['Reina Pepiada', 'La Pelúa', 'Dominó', 'Pabellón Criollo', 'La Sifrina', 'La Rumbera'],
        default: 'Reina Pepiada'
    },
    cedula: {
        type: String,
        validate: {
            validator: function(v) {
                return /^[VE]-?\d{6,8}$/.test(v);
            },
            message: '¡Estimado! tu cédula de identidad debes indicarla de esta forma: V-25417024'
        }
    }
}, {
    timestamps: true // Esto es para saber cuándo se creó y se actualizó.
});

// Mi método para saludar como un buen venezolano:
userSchema.methods.saludar = function() {
    console.log(`¡Bienvenido estimado ${this.nombre}! es todo un gusto tenerte por acá, entonces ¿una ${this.arepaFavorita} para comer?`);
};

const User = mongoose.model('User', userSchema);

module.exports = User;