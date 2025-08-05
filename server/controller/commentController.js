

import comment from '../database/data.js';
let commentPage = (req, res) => {
    res.json(comment)
}

let newComment = (req, res) => {
    let {author, text} = req.body;
    const newComment = {
        id: comment.length + 1,
        author,
        text
    };
    comment.push(newComment);
    res.status(201).json(newComment);
}


export { commentPage, newComment };