export const transcribeAudio = async (audioFile) => {
    const formData = new FormData();
    formData.append('file', audioFile);

    try {
        const response = await fetch('http://localhost:4000/transcribe', {
            method: 'POST',
            body: formData
        });

        if (!response.ok) {
            throw new Error('Lỗi khi gửi file đến server');
        }

        const data = await response.json();
        return data.text;
    } catch (error) {
        console.error('Lỗi khi chép lời:', error);
        throw error;
    }
};
