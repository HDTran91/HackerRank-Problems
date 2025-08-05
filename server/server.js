import express from 'express';
import initialRoute from './web/route.js';
import cors from 'cors';

let app = express();
let hostName = 'localhost';
let port = 5000;

app.use(cors());

app.use(express.json());

initialRoute(app);

app.listen(port, hostName, () => {
    console.log(`Server is running at http://${hostName}:${port}`);
});
export default app;