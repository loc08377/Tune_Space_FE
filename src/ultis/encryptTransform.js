
import { createTransform } from "redux-persist";
import CryptoJS from "crypto-js";

const secretKey = "myS3cr3t@Music_App_2025!"; 

const encrypt = createTransform(
  (inboundState, key) => {
    try {
      const encrypted = CryptoJS.AES.encrypt(
        JSON.stringify(inboundState),
        secretKey
      ).toString();
      return encrypted;
    } catch (e) {
      console.error("Encryption error:", e);
      return inboundState;
    }
  },
  
  (outboundState, key) => {
    try {
      const bytes = CryptoJS.AES.decrypt(outboundState, secretKey);
      const decrypted = JSON.parse(bytes.toString(CryptoJS.enc.Utf8));
      return decrypted;
    } catch (e) {
      console.error("Decryption error:", e);
      return outboundState;
    }
  }
);

export default encrypt;
