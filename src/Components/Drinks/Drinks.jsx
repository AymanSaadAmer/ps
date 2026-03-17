import React, { useState, useEffect } from "react";
import styles from "./Drinks.module.css";
import axios from "axios";
import Galaxy from "../../Components/galaxy/galaxy.jsx";
import emailjs from "@emailjs/browser";

export default function Drinks() {

  const [data, setData] = useState([]);
  const [tableData, setTableData] = useState([]);

  useEffect(() => {

    const savedData = JSON.parse(localStorage.getItem("drinksData")) || [];
    setTableData(savedData);

    axios.get("")
      .then((res) => {
        console.log(res);
      })
      .catch((err) => {
        console.log(err);
      });

  }, []);

  const items = [
    { title: "شاي", className: "item1" },
    { title: "ينسون", className: "item2" },
    { title: "حلبه", className: "item3" },
    { title: "ببسي صغير ", className: "item4" },
    { title: "ببسي وسط", className: "item5" },
    { title: "ببسي كبير", className: "item6" },
    { title: "قرفه", className: "item7" },
    { title: "جنزبيل", className: "item8" },
    { title: "عناب", className: "item9" },
    { title: "انومي كبير", className: "item10" },
    { title: "انومي وسط", className: "item11" },
    { title: "انومي صغير", className: "item12" },
    { title: "قهوه", className: "item13" },
    { title: "موز بالبن", className: "item14" },
    { title: "نعناع", className: "item15" },
    { title: "لمون نعناع", className: "item16" },
    { title: "لمون سخن ", className: "item17" },
    { title: "لمون عادي", className: "item18" },
    { title: "سحلب", className: "item19" },
    { title: "سحلب فواكة", className: "item20" },
    { title: "فراولة", className: "item21" },
    { title: "برتقال", className: "item22" },
    { title: "موز", className: "item23" },
    { title: "مانجو ", className: "item24" },
    { title: "أوريو", className: "item25" },
    { title: "توينكز", className: "item26" },
    { title: "نسكافيه صغير", className: "item27" },
    { title: "نسكافيه كبير", className: "item28" },
    { title: "قهوة بندق", className: "item29" },
    { title: "قهوة فرنساوي", className: "item30" },
    { title: "علبة عصير صغير", className: "item31" },
    { title: "علبة عصير وسط", className: "item32" },
    { title: "علبة عصير كبير", className: "item33" },
  ];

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
    localStorage.setItem("drinksData", JSON.stringify(newData));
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
    localStorage.setItem("drinksData", JSON.stringify(newData));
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
    localStorage.removeItem("drinksData");
  };

  // ارسال الكل
  const sendAll = () => {

    if (tableData.length === 0) {
      alert("لا يوجد طلبات للارسال");
      return;
    }

    const message = tableData
      .map(item => `${item.name} : ${item.count}`)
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

        {/* الكروت */}
        <div className="flex flex-wrap gap-6 w-[95%] m-auto">

          {items.map((item, index) => (
            <div
              key={index}
              className={`w-full sm:w-[48%] lg:w-[32%] h-[250px] rounded-lg flex items-end justify-center ${styles[item.className]}`}
            >

              <button
                onClick={() => handleClick(item.title)}
                className="mb-4 bg-gray-300 px-6 py-2 rounded-md hover:bg-green-600 hover:text-white transition"
              >
                {item.title}
              </button>

            </div>
          ))}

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
                      className="bg-red-500 text-white px-4 py-1 rounded hover:bg-red-700 transition"
                    >
                      حذف
                    </button>
                  </td>

                </tr>
              ))}
            </tbody>

          </table>

          {/* الازرار */}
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