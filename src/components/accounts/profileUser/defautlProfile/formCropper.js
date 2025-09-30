import { useRef, useState } from "react";
import ReactCrop, {
    centerCrop,
    convertToPixelCrop,
    makeAspectCrop,
} from "react-image-crop";
import { setCanvasPreview } from "./setCanvarView";
import RequestApi from "../../../../service/requestAPI/requestAPI";
import { getUserInfoFromCookie } from "../../../../ultis/authUntil";
import { toast } from "react-toastify";
import { uploadToCloudinary } from "../../../../pages/admin/song/cloudinary";

const ASPECT_RATIO = 1;
const MIN_DIMENSION = 150;

function FormCropper({ closeModal, updateAvatar }) {
    const imgRef = useRef(null);
    const previewCanvasRef = useRef(null);
    const [imgSrc, setImgSrc] = useState("");
    const [crop, setCrop] = useState(null);
    const [error, setError] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const userToken = getUserInfoFromCookie();

    const onSelectFile = (e) => {
        const file = e.target.files?.[0];
        if (!file) return;

        const reader = new FileReader();
        reader.addEventListener("load", () => {
            const imageElement = new Image();
            const imageUrl = reader.result?.toString() || "";
            imageElement.src = imageUrl;

            imageElement.addEventListener("load", (e) => {
                if (error) setError("");
                const { naturalWidth, naturalHeight } = e.currentTarget;
                if (naturalWidth < MIN_DIMENSION || naturalHeight < MIN_DIMENSION) {
                    setError("Image must be at least 150 x 150 pixels.");
                    setImgSrc("");
                    return;
                }
                setImgSrc(imageUrl);
            });
        });
        reader.readAsDataURL(file);
    };

    const onImageLoad = (e) => {
        const { width, height } = e.currentTarget;
        const cropSize = Math.min(width, height) * 0.7;
        const cropWidthInPercent = (cropSize / width) * 100;

        const newCrop = makeAspectCrop(
            {
                unit: "%",
                width: cropWidthInPercent,
            },
            ASPECT_RATIO,
            width,
            height
        );
        const centeredCrop = centerCrop(newCrop, width, height);
        setCrop(centeredCrop);
    };

    const handleCropImage = async () => {
        if (!imgRef.current || !previewCanvasRef.current || !crop) {
            setError("Please select and crop an image.");
            return;
        }

        setIsLoading(true);
        try {
            const pixelCrop = convertToPixelCrop(
                crop,
                imgRef.current.width,
                imgRef.current.height
            );

            setCanvasPreview(imgRef.current, previewCanvasRef.current, pixelCrop);

            previewCanvasRef.current.toBlob(async (blob) => {
                if (!blob) {
                    setError("Không thể tạo Blob từ ảnh đã crop.");
                    setIsLoading(false);
                    return;
                }

                const avatar = await uploadToCloudinary(blob, "/songs/avataUser");

                const response = await RequestApi({
                    pathParams: `/user/update/avatar`,
                    methodParams: "PUT",
                    dataParams: {
                        id: userToken.id,
                        avatar: avatar,
                    },
                });

                if (response && response.data) {
                    closeModal();
                    toast.success("Cập nhật hình ảnh thành công!");
                } else {
                    setError("Lỗi lưu hình rồi!");
                }

                setIsLoading(false);
            }, "image/jpeg");
        } catch (err) {
            setError("Error updating avatar: " + err.message);
            setIsLoading(false);
        }
    };

    return (
        <>
            <style>
                {`
                    .ReactCrop {
                        cursor: crosshair;
                        position: relative;
                    }
                    .ReactCrop__child-wrapper {
                        position: relative;
                        display: inline-block;
                    }
                    .ReactCrop__crop-selection {
                        position: absolute;
                        outline: 1px dashed white;
                        cursor: move;
                        border-radius: 50%;
                        background: transparent;
                        transform: translateZ(0);
                        box-shadow: 0 0 0 9999em #00000080;
                    }
                `}
            </style>

            <label className="tw-block tw-mb-3 tw-w-fit">
                <span className="tw-sr-only">Choose profile photo</span>
                <input
                    type="file"
                    accept="image/*"
                    onChange={onSelectFile}
                    className="tw-block tw-w-full tw-text-sm tw-text-slate-500 file:tw-mr-4 file:tw-py-1 file:tw-px-2 file:tw-rounded-full file:tw-border-0 file:tw-text-xs file:tw-bg-gray-700 file:tw-text-sky-300 hover:file:tw-bg-gray-600"
                />
            </label>

            {error && <p className="tw-text-red-400 tw-text-xs">{error}</p>}

            {imgSrc && (
                <div className="tw-flex tw-flex-col tw-items-center">
                    <ReactCrop
                        crop={crop}
                        onChange={(pixelCrop, percentCrop) => setCrop(percentCrop)}
                        circularCrop={true}
                        keepSelection
                        aspect={ASPECT_RATIO}
                        minWidth={MIN_DIMENSION}
                        className="react-crop-container"
                    >
                        <img
                            ref={imgRef}
                            src={imgSrc}
                            alt="Upload"
                            style={{ maxHeight: "70vh" }}
                            onLoad={onImageLoad}
                        />
                    </ReactCrop>

                    <button
                        className="tw-text-white tw-font-mono tw-text-xs tw-py-2 tw-px-4 tw-rounded-2xl tw-mt-4 tw-bg-sky-500 hover:tw-bg-sky-600 tw-flex tw-items-center tw-justify-center tw-gap-2 disabled:tw-opacity-50"
                        onClick={handleCropImage}
                        disabled={isLoading}
                    >
                        {isLoading && (
                            <span className="tw-animate-spin tw-rounded-full tw-h-4 tw-w-4 tw-border-t-2 tw-border-b-2 tw-border-white"></span>
                        )}
                        {isLoading ? "Đang lưu..." : "Lưu thay đổi"}
                    </button>
                </div>
            )}

            {crop && (
                <canvas
                    ref={previewCanvasRef}
                    className="tw-mt-4"
                    style={{
                        display: "none",
                        border: "1px solid black",
                        objectFit: "contain",
                        width: 150,
                        height: 150,
                    }}
                />
            )}
        </>
    );
}

export default FormCropper;
