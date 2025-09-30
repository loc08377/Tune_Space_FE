import { useLocation } from 'react-router-dom';
import { BtnHome } from '../../components/ui/button/button';

import './account.scss';

function AccounLayout({ children }) {
    // Lấy thông tin vị trí hiện tại
    const location = useLocation();
    const currentPath = location.pathname;

    const userPaths = ['/user-profile', '/user-help', '/user-setting'];

    const isUserPath = userPaths.some(path => currentPath.startsWith(path));

    return (
        <div className={isUserPath ? "" : "account-layout"}>
            <div className='layout-top-left'>
                {isUserPath ? "" : <BtnHome />}
            </div>
            <div>
                {children}
            </div>
        </div>
    );
}

export default AccounLayout;