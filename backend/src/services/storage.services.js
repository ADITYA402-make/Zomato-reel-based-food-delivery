require('dotenv').config();
const ImageKit = require('@imagekit/nodejs'); 
const { toFile } = require('@imagekit/nodejs');
//the above 2 lines reagrding to imagekit is complusory write
const imagekit = new ImageKit({
    privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
    publicKey: process.env.IMAGEKIT_PUBLIC_KEY,
    urlEndpoint: process.env.IMAGEKIT_URL_ENDPOINT,
});

async function uploadFile(buffer, fileName) {
    return imagekit.files.upload({
        file: await toFile(buffer, fileName),
        fileName,
        //this is the function that we made to store the file from backend server to imagekit cloud storage and return 
        //the information about the uploaded file like url, fileId, etc. and we can use this information to store in our 
        //database for future use.

        //this imagekit.files.upload() function is a builtin function provided by ImageKit's cloud storage.used to upload the
        //files it takes 2 arguments file and fileName and return a promise that resolves to an object containing information about the uploaded file.
        //file/buffer: The file to be uploaded. It can be a buffer, a readable stream, or a base64-encoded string.
        //fileName: The name of the file to be uploaded. This is the name that will be used to store the file in ImageKit's cloud storage.
    });
}

module.exports = { uploadFile };