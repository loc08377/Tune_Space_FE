import React from 'react';
import SummerBanner from './summerBanner';

const featuredCate = () => {
  return (
    <div>
      <SummerBanner />
      <div className="tw-px-6 tw-py-10">
        <h2 className="tw-text-2xl tw-font-bold tw-mb-6">Nổi Bật</h2>
        <div className="tw-grid tw-grid-cols-2 md:tw-grid-cols-4 tw-gap-4">
          {/* BXH Nhạc Mới */}
          <div className="tw-bg-gradient-to-br tw-from-blue-500 tw-to-blue-700 tw-rounded-xl tw-p-6 tw-flex tw-items-center tw-justify-center tw-font-semibold tw-text-xl">
            BXH Nhạc Mới
          </div>
          {/* Top 100 */}
          <div className="tw-bg-gradient-to-br tw-from-purple-400 tw-to-purple-700 tw-rounded-xl tw-p-6 tw-flex tw-items-center tw-justify-center tw-font-semibold tw-text-xl">
            Top 100
          </div>
          {/* Nhạc Cover */}
          <div className="tw-rounded-xl tw-overflow-hidden tw-relative tw-group">
            <img
              src="https://i.imgur.com/WFxV0As.jpeg"
              className="tw-w-full tw-h-full tw-object-cover"
              alt="Nhạc Cover"
            />
            <div className="tw-absolute tw-inset-0 tw-bg-black/50 tw-flex tw-items-center tw-justify-center tw-text-white tw-font-semibold tw-text-xl tw-group-hover:bg-black/60 tw-transition">
              Nhạc Cover
            </div>
          </div>
          {/* Nhạc Trẻ */}
          <div className="tw-rounded-xl tw-overflow-hidden tw-relative tw-group">
            <img
              src="https://i.imgur.com/zvzkCeC.jpeg"
              className="tw-w-full tw-h-full tw-object-cover"
              alt="Nhạc Trẻ"
            />
            <div className="tw-absolute tw-inset-0 tw-bg-black/50 tw-flex tw-items-center tw-justify-center tw-text-white tw-font-semibold tw-text-xl tw-group-hover:bg-black/60 tw-transition">
              Nhạc Trẻ
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default featuredCate;
