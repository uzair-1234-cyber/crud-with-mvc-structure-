let mongoose = require("mongoose");

let connectDB = async () => {
    try {
        let conn = await mongoose.connect(process.env.MONGO_URI,)
        console.log(`MongoDB Connected: ${conn.connection.host}`);

    } catch (error) {
        console.error(`Error: ${error.message}`);
        process.exit(1);
    }
}
    module.exports = connectDB 