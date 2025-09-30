// hàm này để giải cookie ra để lấy thông tin user từ cookie


export function getUserInfoFromCookie() {
    try {
        const cookies = document.cookie.split('; ');
        const userInfoCookie = cookies.find(row => row.startsWith('userInfo='));
        if (userInfoCookie) {
            const value = decodeURIComponent(userInfoCookie.split('=')[1]);
            return JSON.parse(value);
        }
        return null;
    } catch (error) {
        return null;
    }
}

export function getCookie (name) {
  const cookieStr = `; ${document.cookie}`;
  const parts = cookieStr.split(`; ${name}=`);
  if (parts.length === 2) {
    return parts.pop().split(';').shift();  
  }
  return null;
}
