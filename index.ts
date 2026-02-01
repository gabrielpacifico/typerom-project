import express  from "express";
import { AppDataSource } from './src/database/AppDataSource';
import cors from 'cors';
import routes from './src/routes/index';

const app = express();
const PORT = 5000;

AppDataSource.initialize()
    .then(() => {
        console.log("Conexão feita com o banco de dados.");
        app.use(express.json());
        app.use(cors());
        app.use('/api', routes);
        
        app.listen(PORT, () => {
            console.log(`Servidor rodando na porta: ${PORT} 😎😎`);
        })
    });