import React, { useState, useEffect } from "react";
import styles from "./Chipsy.module.css";
import Galaxy from "../../Components/galaxy/galaxy.jsx";
import emailjs from "@emailjs/browser";

export default function Chipsy() {

  const [tableData, setTableData] = useState([]);

  // تحميل البيانات
  useEffect(() => {
    const savedData = JSON.parse(localStorage.getItem("chipsyData")) || [];
    setTableData(savedData);
  }, []);

  // إضافة عنصر
  const handleClick = (title) => {

    const existingItem = tableData.find(item => item.name === title);

    let newData;

    if (existingItem) {

      newData = tableData.map(item =>
        item.name === title
          ? { ...item, count: item.count + 1 }
          : item
      );

    } else {

      newData = [...tableData, { name: title, count: 1 }];

    }

    setTableData(newData);
    localStorage.setItem("chipsyData", JSON.stringify(newData));
  };

  // حذف عنصر واحد
  const handleDelete = (index) => {

    const newData = [...tableData];

    if (newData[index].count > 1) {

      newData[index].count -= 1;

    } else {

      newData.splice(index, 1);

    }

    setTableData(newData);
    localStorage.setItem("chipsyData", JSON.stringify(newData));
  };

  // حذف الكل
  const handleDeleteAll = () => {

    if (tableData.length === 0) {
      alert("لا يوجد طلبات لحذفها");
      return;
    }

    if (!window.confirm("هل تريد حذف كل الطلبات؟")) {
      return;
    }

    setTableData([]);
    localStorage.removeItem("chipsyData");
  };

  // ارسال الكل
  const sendAll = () => {

    if (tableData.length === 0) {
      alert("لا يوجد طلبات للارسال");
      return;
    }

    const message = tableData
      .map(item => `${item.count} ${item.name}`)
      .join("\n");

    const templateParams = {
      message: message
    };

    emailjs.send(
      "538538Qweqwe",
      "template_0lup37s",
      templateParams,
      "_eL-Xfi2Z3LMHvzb0"
    )
    .then(() => {
      alert("تم ارسال الطلب");
    })
    .catch((error) => {
      console.log(error);
      alert("حدث خطأ أثناء الارسال");
    });
  };

  return (
    <>
      <div className="relative min-h-screen overflow-hidden">

        {/* خلفية النجوم */}
        <div className="fixed inset-0 -z-10">
          <Galaxy
            density={1}
            glowIntensity={0.35}
            saturation={0.5}
            hueShift={140}
            mouseInteraction={true}
            transparent={true}
          />
        </div>

        <h1 className="text-center text-green-700 text-2xl font-bold my-5">
          شيبسي
        </h1>

        {/* الكروت */}
        <div className="flex flex-wrap gap-6 w-[90%] m-auto">

          <div className={styles.Chipsy5}>
            <button
              onClick={() => handleClick("شيبسي 5 جنية")}
              className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-gray-300 px-6 py-2 rounded-md hover:bg-green-500 hover:text-white"
            >
              شيبسي 5 جنية
            </button>
          </div>

          <div className={styles.Chipsy10}>
            <button
              onClick={() => handleClick("شيبسي 10 جنية")}
              className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-gray-300 px-6 py-2 rounded-md hover:bg-green-500 hover:text-white"
            >
              شيبسي 10 جنية
            </button>
          </div>

          <div className={styles.Chipsy15}>
            <button
              onClick={() => handleClick("شيبسي 15 جنية")}
              className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-gray-300 px-6 py-2 rounded-md hover:bg-green-500 hover:text-white"
            >
              شيبسي 15 جنية
            </button>
          </div>

          <div className={styles.Chipsy20}>
            <button
              onClick={() => handleClick("شيبسي 20 جنية")}
              className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-gray-300 px-6 py-2 rounded-md hover:bg-green-500 hover:text-white"
            >
              شيبسي 20 جنية
            </button>
          </div>

        </div>

        {/* الجدول */}
        <div className="w-[90%] m-auto mt-10">

          <table className="w-full border text-center">

            <thead className="bg-gray-200">
              <tr>
                <th className="border p-2">المنتج</th>
                <th className="border p-2">العدد</th>
                <th className="border p-2">حذف</th>
              </tr>
            </thead>

            <tbody>
              {tableData.map((item, index) => (
                <tr key={index}>

                  <td className="border p-2">{item.name}</td>

                  <td className="border p-2">{item.count}</td>

                  <td className="border p-2">
                    <button
                      onClick={() => handleDelete(index)}
                      className="bg-red-500 text-white px-4 py-1 rounded hover:bg-red-700"
                    >
                      حذف
                    </button>
                  </td>

                </tr>
              ))}
            </tbody>

          </table>

          <div className="flex gap-4 mt-4">

            <button
              onClick={sendAll}
              className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded"
            >
              ارسال الكل
            </button>

            <button
              onClick={handleDeleteAll}
              className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded"
            >
              حذف الكل
            </button>

          </div>

        </div>

      </div>
    </>
  );
}