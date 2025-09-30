function ProgressRow({ label, helper, value, max }) {
    const pct = Math.min(100, Math.round((value / max) * 100));
    return (
        <div className="tw-space-y-2">
            <div className="tw-flex tw-items-end tw-justify-between tw-gap-3">
                <span className="tw-text-sm tw-font-medium">{label}</span>
                <span className="tw-text-xs tw-text-gray-500">{value} / {max}</span>
            </div>
            <div className="tw-h-2.5 tw-w-full tw-rounded-full tw-bg-gray-100 tw-overflow-hidden">
                <div className="tw-h-full tw-rounded-full tw-bg-emerald-500 tw-transition-all" style={{ width: pct + "%" }} />
            </div>
            {helper && <p className="tw-text-xs tw-text-gray-500">{helper}</p>}
        </div>
    );
}
export default ProgressRow;