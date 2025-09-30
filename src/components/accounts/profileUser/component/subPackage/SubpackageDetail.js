import { useSelector, useDispatch } from 'react-redux';
import SubCard from './subCard';
import { useEffect } from 'react';
import { getSubscriptionStatus } from '../../../../../store/actions/actionsSubPackage';

function SubPackageDetail() {
    const subscriptionStatus = useSelector((state) => state.subpackage.subscriptionStatus);
    const dispatch = useDispatch();

    useEffect(() => {
        dispatch(getSubscriptionStatus());
    }, [dispatch]);

    // Tạo dữ liệu cho SubCard
    const CarDefautl = subscriptionStatus && Object.keys(subscriptionStatus).length > 0
        ? [{
            className: "vip-card",
            title: "Gói thành viên VIP",
            info: [
                "1 tài khoản dành cho sinh viên",
                "Nghe nhạc không quảng cáo",
                "Tải bài hát và nghe offline",
                "Hủy bất cứ lúc nào",
            ],
            lastDay: subscriptionStatus.lastDay,
            daysRemaining: subscriptionStatus.daysRemaining,
            showIcon: false,
            icon: "fal fa-user-graduate",
        }]
        : [];

    return (
        <div className="row" style={{ "--bs-gutter-x": "0rem" }}>
            <div className="col-4"></div>
            {CarDefautl.map((item, index) => (
                <div className="col-xl-4 col-12 mt-2" key={index}>
                    <SubCard data={item} detail={true} />
                </div>
            ))}
        </div>
    );
}

export default SubPackageDetail;