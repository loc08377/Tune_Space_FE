import axios from 'axios';

export const uploadToCloudinary = async (file, folder = 'songs') => {
  const formData = new FormData();
  formData.append('file', file);
  formData.append('upload_preset', 'tthh_preset'); // preset bạn tạo ở Cloudinary
  formData.append('folder', folder);

  const response = await axios.post(
    'https://api.cloudinary.com/v1_1/dsk9qyvn1/auto/upload',
    formData
  );

  return response.data.secure_url;
};