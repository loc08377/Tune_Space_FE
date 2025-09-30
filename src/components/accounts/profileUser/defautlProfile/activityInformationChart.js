// OilReserveChart.js
import React from "react";
import { CanvasJSChart } from "canvasjs-react-charts";

const OilReserveChart = () => {
    const dataPoints = [
        { x: 1, y: 4, label: "1" },
        { x: 2, y: 5, label: "2" },
        { x: 3, y: 6, label: "3" },
        { x: 4, y: 3, label: "4" },
        { x: 5, y: 7, label: "5" },
        { x: 6, y: 4, label: "6" },
        { x: 7, y: 6, label: "7" },
        { x: 8, y: 5, label: "8" },
        { x: 9, y: 8, label: "9" },
        { x: 10, y: 9, label: "10" },
        { x: 11, y: 7, label: "11" },
        { x: 12, y: 6, label: "12" },
        { x: 13, y: 5, label: "13" },
        { x: 14, y: 4, label: "14" },
        { x: 15, y: 10, label: "15" },
        { x: 16, y: 11, label: "16" },
        { x: 17, y: 12, label: "17" },
        { x: 18, y: 6, label: "18" },
        { x: 19, y: 5, label: "19" },
        { x: 20, y: 7, label: "20" },
        { x: 21, y: 8, label: "21" },
        { x: 22, y: 9, label: "22" },
        { x: 23, y: 10, label: "23" },
        { x: 24, y: 11, label: "24" },
        { x: 25, y: 12, label: "25" },
        { x: 26, y: 6, label: "26" },
        { x: 27, y: 7, label: "27" },
        { x: 28, y: 8, label: "28" },
        { x: 29, y: 9, label: "29" },
        { x: 30, y: 10, label: "30" },
    ];

    const options = {
        backgroundColor: "#000000", // nền đen

        title: {
            fontColor: "#ffffff", // màu chữ tiêu đề
            text: "Thời lượng xem mỗi ngày trong tháng"
        },
        axisX: {
            labelFontColor: "#ffffff", // màu chữ trục
            lineColor: "#ffffff",      // màu trục
            tickColor: "#ffffff",
            interval: 1
        },
        axisY: {
            labelFontColor: "#ffffff", // màu chữ trục
            lineColor: "#ffffff",      // màu trục
            tickColor: "#ffffff",
            interval: 3,
            maximum: 24,
            suffix: "h"
        },
        data: [
            {
                
                type: "column",
                dataPoints: dataPoints
            }
        ]
    };

    return <CanvasJSChart options={options} />;
};

export default OilReserveChart;
