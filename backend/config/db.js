import mongoose from "mongoose";

const dbCon = async () => {
     try {
          const dbURL = `${process.env.DB_URL}`
          await mongoose.connect(dbURL);
          console.log(`database connected successfully`)
          console.log("Connected to DB:", mongoose.connection.name);
     } catch (error) {
          console.log(`error connecting to the database: ${error.message}`)
          process.exit(1);          
     }
}

export default dbCon;