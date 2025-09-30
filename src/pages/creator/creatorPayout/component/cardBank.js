import { useEffect, useState, useRef } from "react";
import RequestApi from "../../../../service/requestAPI/requestAPI";
import { toast } from "react-toastify";

const BANK_STYLES = [
    { code: "VCB", name: "Vietcombank", logo: "https://seeklogo.com/images/V/vietcombank-logo-391DB412E4-seeklogo.com.png", gradient: "tw-from-green-600 tw-to-green-800" },
    { code: "TCB", name: "Techcombank", logo: "https://seeklogo.com/images/T/techcombank-logo-9E62BCE8F4-seeklogo.com.png", gradient: "tw-from-red-600 tw-to-red-800" },
    { code: "ACB", name: "ACB", logo: "https://seeklogo.com/images/A/acb-bank-logo-720F816479-seeklogo.com.png", gradient: "tw-from-blue-500 tw-to-blue-700" },
    { code: "BIDV", name: "BIDV", logo: "https://seeklogo.com/images/B/bidv-bank-logo-50247A24BA-seeklogo.com.png", gradient: "tw-from-cyan-600 tw-to-blue-800" },
    { code: "VTB", name: "VietinBank", logo: "https://seeklogo.com/images/V/vietinbank-logo-FF1BC9A7C8-seeklogo.com.png", gradient: "tw-from-indigo-600 tw-to-indigo-800" },
    { code: "MB", name: "MB Bank", logo: "https://seeklogo.com/images/M/mb-bank-logo-F9E4E76B98-seeklogo.com.png", gradient: "tw-from-indigo-500 tw-to-purple-600" },
    { code: "VPB", name: "VPBank", logo: "https://seeklogo.com/images/V/vpbank-logo-58912CC9E5-seeklogo.com.png", gradient: "tw-from-green-500 tw-to-green-700" },
];

const maskAccount = (no = "") => no.length <= 4 ? no : `**** **** ${no.slice(-4)}`;

function CardBank() {
    const [banks, setBanks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [activeMenuId, setActiveMenuId] = useState(null);
    const [isBulkDeleteMode, setIsBulkDeleteMode] = useState(false);
    const [selectedIds, setSelectedIds] = useState([]);
    const menuRef = useRef();
    const [confirmDeleteIds, setConfirmDeleteIds] = useState([]);
    const [showConfirmModal, setShowConfirmModal] = useState(false);

    useEffect(() => {
        const fetchBanks = async () => {
            try {
                const response = await RequestApi({
                    pathParams: "/bank/bank-card",
                    methodParams: "GET"
                });
                if (response.data) setBanks(response.data);
                else setError("Không có dữ liệu ngân hàng.");
            } catch (err) {
                console.error(err);
                setError("Lỗi tải dữ liệu ngân hàng.");
            } finally {
                setLoading(false);
            }
        };
        fetchBanks();
    }, []);

    useEffect(() => {
        const handleClickOutside = (e) => {
            if (menuRef.current && !menuRef.current.contains(e.target)) {
                setActiveMenuId(null);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const openConfirmModal = (ids) => {
        setConfirmDeleteIds(ids);
        setShowConfirmModal(true);
    };

    const closeConfirmModal = () => {
        setConfirmDeleteIds([]);
        setShowConfirmModal(false);
    };

    const handleDeleteConfirmed = async () => {
        try {
            const response = await RequestApi({
                pathParams: "/bank/update-status",
                methodParams: "POST",
                dataParams: { ids: confirmDeleteIds }
            });
            if (response.status === 0) {
                toast.success(response.message);
                setBanks(prev => prev.filter(b => !confirmDeleteIds.includes(b.id)));
            } else {
                toast.error(response.message || "Xóa ngân hàng thất bại!");
            }
        } catch (e) {
            console.error(e);
            toast.error("Đã xảy ra lỗi khi xóa ngân hàng!");
        } finally {
            setSelectedIds([]);
            setIsBulkDeleteMode(false);
            closeConfirmModal();
        }
    };


    const toggleSelect = (id) => {
        setSelectedIds(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]);
    };

    if (loading) return <p className="tw-text-center tw-text-gray-500">Đang tải...</p>;
    if (error) return <p className="tw-text-center tw-text-red-500">{error}</p>;

    return (
        <div className="tw-mx-auto tw-p-4">
            <div className="tw-flex tw-items-center tw-justify-between tw-mb-6 tw-w-full">
                <div className="tw-flex-1"></div> {/* Rỗng để đẩy tiêu đề vào giữa */}

                <h2 className="tw-text-xl tw-font-bold tw-text-blue-700 tw-text-center tw-flex-1">
                    Thông tin ngân hàng của bạn
                </h2>

                <div className="tw-flex-1 tw-flex tw-justify-end tw-gap-2">
                    {!isBulkDeleteMode ? (
                        <button onClick={() => setIsBulkDeleteMode(true)} className="tw-bg-blue-600 tw-text-stone-100 tw-font-medium tw-py-1 tw-px-3 tw-rounded hover:tw-bg-blue-500 tw-transition">
                            Tùy chọn
                        </button>
                    ) : (
                        <>
                            <button onClick={() => openConfirmModal(selectedIds)} className="tw-bg-red-600 tw-text-white tw-font-medium tw-py-1 tw-px-3 tw-rounded hover:tw-bg-red-700 tw-transition">
                                Xác nhận xóa
                            </button>
                            <button onClick={() => { setIsBulkDeleteMode(false); setSelectedIds([]); }} className="tw-bg-gray-200 tw-text-gray-700 tw-font-medium tw-py-1 tw-px-3 tw-rounded hover:tw-bg-gray-300 tw-transition">
                                Hủy
                            </button>
                            <button onClick={() => setSelectedIds(selectedIds.length === banks.length ? [] : banks.map(b => b.id))} className="tw-bg-blue-100 tw-text-blue-700 tw-font-medium tw-py-1 tw-px-3 tw-rounded hover:tw-bg-blue-200 tw-transition">
                                {selectedIds.length === banks.length ? "Bỏ chọn tất cả" : "Chọn tất cả"}
                            </button>
                        </>
                    )}
                </div>
            </div>


            <div className="tw-grid tw-grid-cols-1 sm:tw-grid-cols-2 md:tw-grid-cols-3 xl:tw-grid-cols-4 tw-gap-6">
                {banks.map((bank) => {
                    const bankStyle = BANK_STYLES.find(b =>
                        b.code.toLowerCase() === bank.nameAccount?.toLowerCase() ||
                        b.name.toLowerCase() === bank.nameAccount?.toLowerCase()
                    ) || BANK_STYLES[0];

                    const isMenuOpen = activeMenuId === bank.id;

                    return (
                        <div key={bank.id} className={`tw-relative tw-rounded-2xl tw-p-5 tw-text-white tw-shadow-lg hover:tw-shadow-xl tw-transition-all tw-bg-gradient-to-br ${bankStyle.gradient}`}>
                            {isBulkDeleteMode ? (
                                <input type="checkbox" className="tw-absolute tw-top-3 tw-right-3 tw-w-5 tw-h-5" checked={selectedIds.includes(bank.id)} onChange={() => toggleSelect(bank.id)} />
                            ) : (
                                <div className="tw-absolute tw-top-3 tw-right-3">
                                    <button onClick={() => setActiveMenuId(isMenuOpen ? null : bank.id)} className="tw-bg-white/20 hover:tw-bg-white/30 tw-px-2 tw-rounded-full tw-text-white tw-font-bold">⋮</button>
                                    {isMenuOpen && (
                                        <div ref={menuRef} className="tw-absolute tw-right-0 tw-mt-2 tw-bg-gray-50 tw-text-gray-700 tw-rounded-xl tw-shadow-lg tw-z-50 tw-w-32 tw-border tw-border-gray-200">
                                            <button onClick={() => openConfirmModal([bank.id])} className="tw-block tw-w-full tw-text-left tw-px-4 tw-py-2 tw-rounded-xl focus:tw-outline-none hover:tw-bg-red-100 hover:tw-text-red-600 tw-transition-colors">
                                                Xóa
                                            </button>
                                        </div>
                                    )}
                                </div>
                            )}

                            <div className="tw-flex tw-items-center tw-space-x-3">
                                <img src={bankStyle.logo} alt={bankStyle.name} className="tw-w-10 tw-h-10 tw-rounded-full tw-border tw-border-white" />
                                <div>
                                    <p className="tw-font-semibold tw-text-white/90 truncate">{bank.nameAccount || bankStyle.name}</p>
                                    <p className="tw-text-xs tw-text-white/70">#{bank.id}</p>
                                </div>
                            </div>

                            <div className="tw-mt-5">
                                <p className="tw-text-sm tw-text-white/70">Số tài khoản</p>
                                <p className="tw-text-lg tw-font-semibold tw-tracking-wider">{maskAccount(bank.numberAccount)}</p>
                            </div>
                            <div className="tw-mt-4 tw-text-xs tw-text-white/80">Ngày liên kết: {bank.createDate}</div>
                        </div>
                    );
                })}
            </div>

            {showConfirmModal && (
                <div className="tw-fixed tw-inset-0 tw-bg-black/40 tw-flex tw-items-center tw-justify-center tw-z-[9999]">
                    <div className="tw-bg-white tw-rounded-xl tw-shadow-xl tw-p-6 tw-w-full tw-max-w-md">
                        <h3 className="tw-text-lg tw-font-bold tw-mb-4 tw-text-blue-600">Xác nhận xóa</h3>
                        <p className="tw-mb-6 tw-text-stone-900">
                            Bạn có chắc chắn muốn xóa {confirmDeleteIds.length} ngân hàng không? Hành động này không thể hoàn tác.
                        </p>
                        <div className="tw-flex tw-justify-end tw-gap-3">
                            <button onClick={closeConfirmModal} className="tw-px-4 tw-py-2 tw-bg-gray-200 tw-text-gray-700 tw-rounded hover:tw-bg-gray-300">
                                Hủy
                            </button>
                            <button onClick={handleDeleteConfirmed} className="tw-px-4 tw-py-2 tw-bg-red-600 tw-text-white tw-rounded hover:tw-bg-red-700">
                                Xác nhận
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default CardBank;
