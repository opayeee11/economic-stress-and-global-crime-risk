import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import dbCon from './config/db.js';
import authroutes from './routes/authRoutes.js';
import ecsuserroutes from './routes/ecsIndividualRoutes.js';
import ecsglobalroutes from './routes/ecsGlobalRoutes.js';


const app = express();

dotenv.config();
app.use(cors());
app.use(express.json())
console.log(process.env.DB_URL)
dbCon();
const PORT = process.env.PORT || 5000

app.use('/api/auth',authroutes);
app.use('/api/ecs',ecsuserroutes);
app.use('/api/ecs-global',ecsglobalroutes);

app.listen(PORT, () => {
  console.log(`server is listening on ${PORT}`);
});
