const mongoose = require('mongoose');


const procuctSchema = new mongoose.Schema ({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

     servicio: {
        type: String,
        required: true
    },

    razon: {
        type: String,
        required: true
    },

});