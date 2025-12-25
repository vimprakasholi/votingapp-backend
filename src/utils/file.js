import { v2 as cloudinary } from "cloudinary";

const cloudinaryFolder = "voting-app";

async function uploadFile(files) {
  const uploadedFiles = [];
  for (const file of files) {
    const result = await new Promise((resolve, reject) => {
      cloudinary.uploader
        .upload_stream(
          {
            folder: cloudinaryFolder,
          },
          (error, data) => {
            if (error) return reject(error);
            resolve(data);
          }
        )
        .end(file.buffer);
    });
    uploadedFiles.push(result);
  }
  return uploadedFiles;
}

export default uploadFile;
