const { sendSuccess, sendError } = require('../utils/responseHandler');

const getAllPosts = (req, res) => {
    try {
        let postsData = [
            { id: 2, title: 'My Second Post', date: '2023-10-26', views: 222 },
            { id: 1, title: 'My First Post', date: '2023-10-25', views: 223 }
        ];
        sendSuccess(res, { posts: postsData }, 'Posts retrieved successfully', 200);
    } catch (err) {
        sendError(res, err, 'Failed to retrieve posts', 500);
    }
};

const getPostById = (req, res) => {
    try {
        let postId = req.params.id;
        sendSuccess(res, { postID: postId }, 'Post retrieved successfully', 200);
    } catch (err) {
        sendError(res, err, 'Failed to retrieve post', 500);
    }
};

module.exports = {
    getAllPosts,
    getPostById
};