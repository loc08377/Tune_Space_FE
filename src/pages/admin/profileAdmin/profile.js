import { useState } from 'react';
import { InputAdmin } from '../../../components/ui/input/input'; // Thay đổi tên thành InputAdmin nếu cần
import { BtnAdmin } from '../../../components/ui/button/button'; // Đảm bảo sử dụng BtnAdmin
import { useNavigate } from 'react-router-dom';

const Profile = () => {
  const navigate = useNavigate();

  const [user, setUser] = useState({
    hoTen: 'Nguyễn Văn A',
    email: 'a@gmail.com',
    soDienThoai: '0901234567',
    gioiTinh: 'Nam',
    ngaySinh: '2000-01-01',
    avatar: 'https://i.pravatar.cc/100',
  });

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const newAvatar = URL.createObjectURL(file);
      setUser({ ...user, avatar: newAvatar });
    }
  };

  return (
    <div className="p-4 max-w-xl mx-auto">
      <h2 className="text-xl font-bold mb-6">Thông tin cá nhân</h2>

      <div className="flex flex-col items-center gap-4">
        <img
          src={user.avatar}
          alt="Avatar"
          className="w-24 h-24 rounded-full object-cover border"
        />
        <input type="file" onChange={handleAvatarChange} className="text-sm" />
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4">
        <div>
          <label className="text-sm">Họ tên</label>
          <InputAdmin name="hoTen" value={user.hoTen} onChange={handleChange} />
        </div>

        <div>
          <label className="text-sm">Email</label>
          <InputAdmin name="email" value={user.email} onChange={handleChange} disabled />
        </div>

        <div>
          <label className="text-sm">Số điện thoại</label>
          <InputAdmin
            name="soDienThoai"
            value={user.soDienThoai}
            onChange={handleChange}
          />
        </div>

        <div>
          <label className="text-sm">Giới tính</label>
          <select
            name="gioiTinh"
            value={user.gioiTinh}
            onChange={handleChange}
            className="border rounded px-2 py-1 w-full"
          >
            <option value="Nam">Nam</option>
            <option value="Nữ">Nữ</option>
            <option value="Khác">Khác</option>
          </select>
        </div>

        <div>
          <label className="text-sm">Ngày sinh</label>
          <InputAdmin
            type="date"
            name="ngaySinh"
            value={user.ngaySinh}
            onChange={handleChange}
          />
        </div>
      </div>

      <div className="mt-6 flex justify-between">
        <BtnAdmin onClick={() => alert('Đã lưu thông tin')}>Lưu thông tin</BtnAdmin>
        <BtnAdmin variant="outline" onClick={() => navigate('/doi-mat-khau')}>
          Đổi mật khẩu
        </BtnAdmin>
      </div>
    </div>
  );
};

export default Profile;
