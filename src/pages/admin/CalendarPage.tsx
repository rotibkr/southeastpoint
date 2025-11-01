import React, { useState } from "react";
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import dayjs from "dayjs";
import { Card, List, Breadcrumb, Tag } from "antd";
import { HomeOutlined } from "@ant-design/icons";
import type { EventClickArg } from "@fullcalendar/core";
import interactionPlugin from "@fullcalendar/interaction";

interface Task {
  id: string;
  title: string;
  date: string;
  category: string;
  pic: string; // nama penanggung jawab
  time: string; // jam tugas, misal "08:00"
}

const CalendarPage: React.FC = () => {
  const [selectedDate, setSelectedDate] = useState<string>(
    dayjs().format("YYYY-MM-DD")
  );  

  const today = dayjs().format("YYYY-MM-DD");
  
  // ✅ Contoh data task
  const tasks: Task[] = [
    { id: "1", title: "Airport & Hotel Transfer", date: today, category: "Work", pic: "Budianto", time: "08:00" },
    { id: "2", title: "Hotel Transfer", date: today, category: "Work", pic: "Sari", time: "10:00" },
    { id: "3", title: "Tours / Sightseeing", date: today, category: "Work", pic: "Agus", time: "13:00" },
    { id: "4", title: "Wedding Service", date: "2025-11-02", category: "Work", pic: "Rina", time: "09:00" },
    { id: "5", title: "Special Events", date: "2025-11-02", category: "Work", pic: "Tono", time: "15:00" },
    { id: "6", title: "Student & Corporate Service", date: "2025-11-03", category: "Work", pic: "Lina", time: "08:30" },
    { id: "7", title: "Property Tour Service", date: "2025-11-03", category: "Work", pic: "Doni", time: "11:00" },
    { id: "8", title: "Airport & Hotel Transfer", date: "2025-11-04", category: "Work", pic: "Budianto", time: "09:00" },
    { id: "9", title: "Hotel Transfer", date: "2025-11-04", category: "Work", pic: "Sari", time: "14:00" },
    { id: "10", title: "Tours / Sightseeing", date: "2025-11-05", category: "Work", pic: "Agus", time: "10:00" },
  ];

  const taskCounts = tasks.reduce<Record<string, number>>((acc, task) => {
    if (!acc[task.date]) acc[task.date] = 0;
    acc[task.date]++;
    return acc;
  }, {});  

  // ✅ Konversi tasks ke format FullCalendar event
  const events = Object.entries(taskCounts).map(([date, count]) => ({
    id: date,
    title: `${count} Tasks`, // atau `${count} Tours` sesuai kategori
    start: date,
    backgroundColor: "#1890ff",
    borderColor: "transparent",
  }));

  const selectedTasks = tasks.filter((t) => t.date === selectedDate);

  const handleDateClick = (info: any) => {
    setSelectedDate(info.dateStr);
  };

  const handleEventClick = (info: EventClickArg) => {
    setSelectedDate(dayjs(info.event.start).format("YYYY-MM-DD"));
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 py-12 pt-[100px]">
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        
        {/* ✅ Breadcrumb */}
        <Breadcrumb
          items={[
            { title: <HomeOutlined />, href: "/" },
            { title: "Admin" },
            { title: "Calendar" },
          ]}
          className="mb-8 text-gray-600"
        />

        {/* ✅ Title */}
        <div className="bg-white p-5 rounded-xl shadow-sm mb-6 border border-gray-100">
          <h1 className="text-2xl font-bold text-gray-800 mb-1 mt-3">Calendar</h1>
          <p className="text-gray-500">
            View and manage your scheduled tasks for the month
          </p>
        </div>

        {/* ✅ Full Calendar */}
        <Card className="rounded-2xl shadow-sm border border-gray-100 mb-8">

          <style>
            {`
              .fc-today-button {
                background: linear-gradient(90deg, #00bf63 0%, #00bfff 100%) !important;
                color: white !important;
                border: none !important;
                border-radius: 8px !important;
                padding: 6px 12px !important;
                font-weight: 600 !important;
                transition: background 0.2s ease, opacity 0.2s ease;
                cursor: pointer !important;
              }

              .fc-today-button:hover {
                opacity: 0.9 !important;
              }

              .fc-today-button:disabled {
                background: linear-gradient(90deg, #a0a0a0 0%, #c0c0c0 100%) !important;
                color: #f5f5f5 !important;
                opacity: 0.8 !important;
                cursor: not-allowed !important;
                box-shadow: none !important;
              }

              /* 🟩 Tombol prev & next */
              .fc-prev-button,
              .fc-next-button {
                background: #f1f5f9 !important;
                color: #333 !important;
                border: none !important;
                width: 36px !important;
                height: 36px !important;
                display: flex !important;
                align-items: center !important;
                justify-content: center !important;
                transition: background 0.2s ease, color 0.2s ease;
                cursor: pointer !important;
              }

              .fc-prev-button {
                border-radius: 8px 0 0 8px !important; /* kiri bulat */
              }

              .fc-next-button {
                border-radius: 0 8px 8px 0 !important; /* kanan bulat */
              }

              .fc-prev-button:hover,
              .fc-next-button:hover {
                background: linear-gradient(90deg, #00bf63 0%, #00bfff 100%) !important;
                color: white !important;
              }

              .fc-prev-button:disabled,
              .fc-next-button:disabled {
                background: #e5e7eb !important;
                color: #999 !important;
                cursor: not-allowed !important;
              }
            `}
          </style>


          <FullCalendar
            plugins={[dayGridPlugin, interactionPlugin]} // ✅ ditambah interaction
            initialView="dayGridMonth"
            height="auto"
            events={events}
            dateClick={handleDateClick}
            eventClick={handleEventClick}
            headerToolbar={{
              left: "prev,next today title",
              center: "",
              right: "",
            }}
            buttonText={{
              today: "Go To Today", // ✅ ubah teks tombol
            }}
          />

        </Card>

        {/* ✅ Task List */}
        <Card className="rounded-2xl shadow-sm border border-gray-100">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">
            Tasks on {dayjs(selectedDate).format("dddd, MMMM D, YYYY")}
          </h2>

          {selectedTasks.length > 0 ? (
            <List
              itemLayout="horizontal"
              dataSource={selectedTasks}
              renderItem={(item) => (
                <List.Item>
                  <span>{item.time} - {item.pic} - {item.title}</span>
                </List.Item>
              )}
            />
          ) : (
            <p className="text-gray-500 italic">No tasks on this date.</p>
          )}
        </Card>
      </div>
    </div>
  );
};

export default CalendarPage;
