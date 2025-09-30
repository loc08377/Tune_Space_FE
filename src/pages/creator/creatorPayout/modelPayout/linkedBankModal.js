
 function LinkedBankModal({ banks, loading, error, onClose, onSelectBank,BANK_STYLES , maskAccount}) {
    return (
        <div className="tw-fixed tw-inset-0 tw-bg-black/50 tw-flex tw-items-center tw-justify-center tw-z-50">
            <div className="tw-bg-white tw-rounded-xl tw-p-6 tw-w-[95%] md:tw-w-[1100px] tw-relative">
                <button
                    onClick={onClose}
                    className="tw-absolute tw-top-2 tw-right-2 tw-text-gray-500 hover:tw-text-red-500"
                >
                    ✕
                </button>

                <h3 className="tw-text-lg tw-font-bold tw-text-blue-700 tw-mb-4 tw-text-center">
                    Chọn tài khoản liên kết
                </h3>

                {loading && <p className="tw-text-center tw-text-gray-500">Đang tải...</p>}
                {error && <p className="tw-text-center tw-text-red-500">{error}</p>}

                {!loading && !error && (
                    <div className="tw-grid tw-grid-cols-1 sm:tw-grid-cols-2 md:tw-grid-cols-3 lg:tw-grid-cols-4 tw-gap-4 tw-max-h-[70vh] tw-overflow-y-auto tw-pr-1">
                        {banks.map((b) => {
                            const style = BANK_STYLES[b.bankCode] || BANK_STYLES[b.nameAccount] || BANK_STYLES.VCB;
                            return (
                                <div
                                    key={b.id}
                                    onClick={() => onSelectBank(b)}
                                    className={`tw-bg-gradient-to-br ${style.gradient} tw-rounded-xl tw-p-4 tw-text-white tw-shadow-md hover:tw-scale-105 tw-transition tw-cursor-pointer`}
                                >
                                    <div className="tw-flex tw-items-center tw-mb-3 tw-gap-2">
                                        <img
                                            src={style.logo}
                                            alt={style.name}
                                            className="tw-w-8 tw-h-8 tw-rounded-full tw-border tw-border-white"
                                        />
                                        <div className="tw-font-semibold">{style.name ?? b.nameAccount}</div>
                                        <span className="tw-text-xs tw-text-white/80">#{b.id}</span>
                                    </div>

                                    <div className="tw-text-sm tw-text-white/80">Số tài khoản</div>
                                    <div className="tw-text-xl tw-font-bold">{maskAccount(b.numberAccount)}</div>

                                    <div className="tw-mt-2 tw-text-xs tw-text-white/80">Ngày liên kết: {b.createDate}</div>
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>
        </div>
    );
}
export default LinkedBankModal;
