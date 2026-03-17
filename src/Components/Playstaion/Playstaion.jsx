import React from 'react';
import './Playstaion.module.css';
import axios from 'axios';
import { useState, useEffect } from 'react';
import emailjs from "@emailjs/browser";
import Galaxy from "../../Components/galaxy/galaxy.jsx";

export default function Playstaion() {
  const handleDeleteAll = () => {

  if (tableData.length === 0) {
    alert("لا يوجد بيانات لحذفها");
    return;
  }

  if (!window.confirm("هل أنت متأكد من حذف كل البيانات؟")) {
    return;
  }

  setTableData([]);
  localStorage.removeItem("courtsData");

};

const sendEmail = () => {

  if (tableData.length === 0) {
    alert("لا يوجد بيانات لارسالها");
    return;
  }

  const message = tableData.map(item =>
    `PS: ${item.courtName}
وقت: ${item.time}
ماتش عادي: ${item.normalMatch}
ماتش زوجي: ${item.doubleMatch}
-------------------------`
  ).join("\n");

  const templateParams = {
    to_email: "ahmedsalahabosoud538@gmail.com",
    message: message
  };

  emailjs.send(
    "538538Qweqwe",
    "template_0lup37s",
    templateParams,
    "_eL-Xfi2Z3LMHvzb0"
  )
  .then(() => {
    alert("تم ارسال الجدول الى الايميل");
  })
  .catch((error) => {
    console.log(error);
    alert("حدث خطأ أثناء الارسال");
  });

};

   const [courts, setCourts] = useState(
    Array(8).fill({
      type: "",
      time: 0,
      normalMatch: 0,
      doubleMatch: 0
    })
  );

  const [tableData, setTableData] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("courtsData")) || [];
    setTableData(saved);
  }, []);

  const handleTypeChange = (index, type) => {
    const newCourts = [...courts];
    newCourts[index] = { ...newCourts[index], type };
    setCourts(newCourts);
  };
const handleDelete = (index) => {

  const newData = tableData.filter((_, i) => i !== index);

  setTableData(newData);

  localStorage.setItem("courtsData", JSON.stringify(newData));

};
  const increaseTime = (index) => {
    const newCourts = [...courts];
    newCourts[index].time += 0.25;
    setCourts(newCourts);
  };

  const decreaseTime = (index) => {
    const newCourts = [...courts];
    if (newCourts[index].time > 0) {
      newCourts[index].time -= 0.25;
    }
    setCourts(newCourts);
  };

  const increaseMatch = (index, field) => {
    const newCourts = [...courts];
    newCourts[index][field] += 1;
    setCourts(newCourts);
  };

  const decreaseMatch = (index, field) => {
    const newCourts = [...courts];
    if (newCourts[index][field] > 0) {
      newCourts[index][field] -= 1;
    }
    setCourts(newCourts);
  };

  const handleSave = (index) => {

  const newItem = {
    courtName: `ps ${index + 1}`,
    time: courts[index].time,
    normalMatch: courts[index].normalMatch,
    doubleMatch: courts[index].doubleMatch
  };

  const newData = [...tableData, newItem];

  setTableData(newData);

  localStorage.setItem("courtsData", JSON.stringify(newData));

  // تصفير الدفة بعد الحفظ
  const newCourts = [...courts];
  newCourts[index] = {
    type: "",
    time: 0,
    normalMatch: 0,
    doubleMatch: 0
  };

  setCourts(newCourts);
};

 return (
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

    <div className="relative z-10 w-[90%] m-auto pt-10">

      {/* الدفات */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

        {courts.map((court, index) => (
          <div
            key={index}
            className="border p-4 rounded-xl shadow-lg bg-white/80 backdrop-blur"
          >

            <h1 className="text-center text-xl font-bold mb-4">
              PS {index + 1}
            </h1>

            {/* اختيار النوع */}
            <select
              className="w-full border p-2 mb-4 rounded"
              onChange={(e) => handleTypeChange(index, e.target.value)}
            >
              <option value="">اختر</option>
              <option value="time">وقت</option>
              <option value="normal">ماتش عادي</option>
              <option value="double">ماتش زوجي</option>
            </select>

            {/* الوقت */}
            {court.type === "time" && (
              <>
                <label className="font-semibold">الوقت</label>

                <input
                  className="w-full border p-2 mb-2 rounded"
                  value={court.time}
                  readOnly
                />

                <div className="flex gap-2">
                  <button
                    onClick={() => increaseTime(index)}
                    className="bg-green-500 text-white px-3 py-1 rounded"
                  >
                    +
                  </button>

                  <button
                    onClick={() => decreaseTime(index)}
                    className="bg-red-500 text-white px-3 py-1 rounded"
                  >
                    -
                  </button>
                </div>
              </>
            )}

            {/* ماتش عادي */}
            {court.type === "normal" && (
              <>
                <label className="font-semibold">ماتش عادي</label>

                <input
                  className="w-full border p-2 mb-2 rounded"
                  value={court.normalMatch}
                  readOnly
                />

                <div className="flex gap-2">
                  <button
                    onClick={() => increaseMatch(index, "normalMatch")}
                    className="bg-green-500 text-white px-3 py-1 rounded"
                  >
                    +
                  </button>

                  <button
                    onClick={() => decreaseMatch(index, "normalMatch")}
                    className="bg-red-500 text-white px-3 py-1 rounded"
                  >
                    -
                  </button>
                </div>
              </>
            )}

            {/* ماتش زوجي */}
            {court.type === "double" && (
              <>
                <label className="font-semibold">ماتش زوجي</label>

                <input
                  className="w-full border p-2 mb-2 rounded"
                  value={court.doubleMatch}
                  readOnly
                />

                <div className="flex gap-2">
                  <button
                    onClick={() => increaseMatch(index, "doubleMatch")}
                    className="bg-green-500 text-white px-3 py-1 rounded"
                  >
                    +
                  </button>

                  <button
                    onClick={() => decreaseMatch(index, "doubleMatch")}
                    className="bg-red-500 text-white px-3 py-1 rounded"
                  >
                    -
                  </button>
                </div>
              </>
            )}

            <button
              onClick={() => handleSave(index)}
              className="mt-4 w-full bg-blue-500 hover:bg-blue-600 text-white p-2 rounded"
            >
              حفظ
            </button>

          </div>
        ))}
      </div>

      {/* الجدول */}
      <div className="mt-12 bg-white/90 backdrop-blur p-4 rounded-xl shadow">

        <table className="w-full border text-center">

          <thead className="bg-gray-200">
            <tr>
              <th className="border p-2">Name PS</th>
              <th className="border p-2">الوقت</th>
              <th className="border p-2">ماتش عادي</th>
              <th className="border p-2">ماتش زوجي</th>
              <th className="border p-2">حذف</th>
            </tr>
          </thead>

          <tbody>
            {tableData.map((item, index) => (
              <tr key={index}>
                <td className="border p-2">{item.courtName}</td>
                <td className="border p-2">{item.time}</td>
                <td className="border p-2">{item.normalMatch}</td>
                <td className="border p-2">{item.doubleMatch}</td>

                <td className="border p-2">
                  <button
                    onClick={() => handleDelete(index)}
                    className="bg-red-500 text-white px-3 py-1 rounded"
                  >
                    حذف
                  </button>
                </td>
              </tr>
            ))}
          </tbody>

        </table>

        <div className="flex gap-3 mt-4">

  <button
    onClick={sendEmail}
    className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded"
  >
    ارسال الكل
  </button>

  <button
    onClick={handleDeleteAll}
    className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded"
  >
    حذف الكل
  </button>

</div>

      </div>

    </div>
  </div>
);
}
