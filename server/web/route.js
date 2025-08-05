import express from 'express';
import {newComment, commentPage} from '../controller/commentController.js';
let route = express.Router();

let initialRoute = (app) => {
    route.get('/api/comments', commentPage);
    route.post('/api/comments', newComment);

    return app.use('/', route);
}

export default initialRoute;