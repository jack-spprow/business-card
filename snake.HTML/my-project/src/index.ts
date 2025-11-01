import express from 'express';
import { IndexController } from './controllers';
import { DataService } from './services';

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

const indexController = new IndexController(new DataService());

app.get('/data', indexController.getData.bind(indexController));

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});