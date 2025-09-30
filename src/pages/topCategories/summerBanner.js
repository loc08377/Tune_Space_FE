import React from 'react';

const SummerBanner = () => {
  return (
    <div className="tw-relative tw-w-full tw-h-[350px] tw-bg-[#FEEEA5] tw-overflow-hidden tw-flex tw-items-center tw-justify-center">
      <img
        src="https://d3design.vn/uploads/summer_242_01.jpg"
        alt="Mùa hè"
        className="tw-absolute tw-inset-0 tw-w-full tw-h-full tw-object-cover tw-opacity-90"
      />
      <h1 className="tw-text-[64px] tw-text-red-500 tw-font-extrabold tw-z-10">MÙA HÈ</h1>
    </div>
  );
};

export default SummerBanner;
