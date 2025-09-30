import { useDispatch, useSelector } from 'react-redux';
import { getUserInfoFromCookie } from '../../../../ultis/authUntil';
import './defautlProfile.scss';
import { getSubscriptionStatus } from '../../../../store/actions/actionsSubPackage';
import { useEffect, useState } from 'react';
import { PencilIconEditAvata } from '../../../ui/icon/icon';
import ModelEditAvata from './modelEditAvata';
import RequestApi from '../../../../service/requestAPI/requestAPI';

function DefaultProfile() {
    const userInfo = getUserInfoFromCookie();

    const [userById, setUserById] = useState(null);
    const subscriptionStatus = useSelector((state) => state.subpackage.subscriptionStatus);
    const dispatch = useDispatch();
    const [openModelEditAvata, setOpenModelEditAvata] = useState(false);

    const fetchUserById = async () => {
        const response = await RequestApi({
            pathParams: `/users/${userInfo.id}`,
            methodParams: "GET",
        });

        if (response && response.data) {
            setUserById(response.data);
        } else {
            setUserById("Không có người dùng này");
        }
    };
    useEffect(() => {
        fetchUserById();
    }, []);

    useEffect(() => {
        dispatch(getSubscriptionStatus());
    }, [dispatch]);

    useEffect(() => {
        if (!openModelEditAvata) {
            fetchUserById();
        }
    }, [openModelEditAvata]);
    return (
        <>
            <div className={`info-user `}>
                <div class="tw-relative tw-text-white tw-px-8 ">
                    <div class="tw-flex tw-justify-end tw-items-center tw-gap-2 ">
                        {subscriptionStatus.isVip ? (
                            <button class="tw-bg-yellow-400 tw-text-black tw-font-semibold tw-px-4 tw-py-1 tw-rounded-full hover:tw-brightness-110">
                                VIP (${subscriptionStatus.daysRemaining})
                            </button>
                        ) : (
                            <button class="tw-bg-gray-700 tw-text-white tw-px-4 tw-py-1 tw-rounded-full hover:tw-bg-gray-600">
                                Đăng ký VIP Ngay
                            </button>
                        )
                        }
                        <div class="tw-w-8 tw-h-8 tw-rounded-full tw-bg-gray-800 tw-text-center tw-leading-8 tw-ml-2">⋯</div>
                    </div>

                    <div className="tw-flex tw-flex-col tw-items-center tw-justify-center tw-relative">
                        <img
                            src={userById?.avatar ||
                                "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRadJ-YmNxJTg6v9iO22fzR_65KenYJHFB5zg&s"
                            }
                            alt="avatar"
                            className="tw-w-[150px] tw-h-[150px] tw-rounded-full tw-object-cover tw-shadow-lg"
                        />
                        <button
                            className="tw-absolute tw-bottom-12 tw-right-1/2 tw-left-1/2 tw-translate-x-1/2 tw-translate-y-1/4 tw-w-fit 
                                        tw-p-[.35rem] tw-rounded-full tw-bg-gray-800 hover:tw-bg-gray-700 
                                        tw-border tw-border-gray-600"
                            title="Change photo"
                            onClick={() => setOpenModelEditAvata(true)}
                        >
                            <PencilIconEditAvata />
                        </button>
                        <h1 className="tw-mt-4 tw-text-2xl tw-font-bold tw-uppercase">{userById?.fullName || "NGUYEN VAN A"}</h1>
                    </div>
                    {openModelEditAvata && (
                        <ModelEditAvata
                            closeModal={() => setOpenModelEditAvata(false)}
                        />
                    )}
                </div>

            </div>
        </>
    );
}

export default DefaultProfile;