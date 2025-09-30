import { CloseIcon } from "../../../ui/icon/icon";
import FormCropper from "./formCropper";

function ModelEditAvata({ closeModal }) {
    return (
        <>
            <div
                className="tw-relative tw-z-10"
                aria-labelledby="crop-image-dialog"
                role="dialog"
                aria-modal="true"
            >
                <div className="tw-fixed tw-inset-0  tw-bg-opacity-75 tw-transition-all tw-backdrop-blur-[2px]"></div>
                <div className="tw-fixed tw-inset-0 tw-z-10 tw-overflow-y-auto">
                    <div className="tw-flex tw-min-h-full tw-justify-center tw-px-2 tw-py-12 tw-text-center">
                        <div className="tw-relative tw-w-[95%] sm:tw-w-[80%] tw-min-h-[60vh] tw-rounded-2xl tw-bg-[#170F28]/80 tw-text-slate-100 tw-text-left tw-shadow-xl tw-transition-all">
                            <div className="tw-px-5 tw-py-4">
                                <button
                                    type="button"
                                    className="tw-rounded-md tw-p-1 tw-inline-flex tw-items-center tw-justify-center tw-text-gray-400 hover:tw-bg-gray-700 focus:tw-outline-none tw-absolute tw-top-2 tw-right-2"
                                    onClick={closeModal}
                                >
                                    <span className="tw-sr-only">Close menu</span>
                                    <CloseIcon />
                                </button>
                                <FormCropper closeModal={closeModal} />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

export default ModelEditAvata;