import React, { useState, useEffect } from "react";
import { Table, Input, Button, Space, Tag, Breadcrumb, DatePicker } from "antd";
import { SearchOutlined, ReloadOutlined, HomeOutlined } from "@ant-design/icons";
import type { ColumnsType } from "antd/es/table";
import dayjs from "dayjs";
import { EditOutlined, DeleteOutlined, PlusOutlined } from "@ant-design/icons";

interface EventPromotionData {
  key: number;
  title: string;
  date: string; // YYYY-MM-DD
  status: "Active" | "Inactive";
}

const EventPromotionPage: React.FC = () => {
  const [data, setData] = useState<EventPromotionData[]>([]);
  const [searchText, setSearchText] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingRecord, setEditingRecord] = useState<EventPromotionData | null>(null);
  const [modalTitle, setModalTitle] = useState("");
  const [modalDate, setModalDate] = useState<dayjs.Dayjs | null>(null);

  useEffect(() => {
    setData([
      { key: 1, title: "Black Friday Sale", date: "2025-11-20", status: "Active" },
      { key: 2, title: "Christmas Event", date: "2025-12-24", status: "Active" },
      { key: 3, title: "New Year Promo", date: "2025-12-31", status: "Inactive" },
      { key: 4, title: "Summer Festival", date: "2025-06-15", status: "Active" },
    ]);
  }, []);

  const filteredData = data.filter(item =>
    item.title.toLowerCase().includes(searchText.toLowerCase())
  );

  const handleCreate = () => {
    setEditingRecord(null);
    setModalTitle("");
    setModalDate(null);
    setIsModalOpen(true);
  };

  const handleEdit = (record: EventPromotionData) => {
    setEditingRecord(record);
    setModalTitle(record.title);
    setModalDate(dayjs(record.date));
    setIsModalOpen(true);
  };

  const handleDelete = (record: EventPromotionData) => {
    if (confirm("Are you sure you want to delete this record?")) {
      setData(prev => prev.filter(item => item.key !== record.key));
    }
  };

  const handleModalSave = () => {
    if (!modalTitle || !modalDate) {
      alert("Title and Date are required");
      return;
    }

    const newRecord: EventPromotionData = {
      key: editingRecord ? editingRecord.key : data.length + 1,
      title: modalTitle,
      date: modalDate.format("YYYY-MM-DD"),
      status: editingRecord?.status || "Active",
    };

    if (editingRecord) {
      setData(prev => prev.map(item => (item.key === editingRecord.key ? newRecord : item)));
    } else {
      setData(prev => [...prev, newRecord]);
    }

    setIsModalOpen(false);
  };

  const columns: ColumnsType<EventPromotionData> = [
    { title: "Title", dataIndex: "title", key: "title", sorter: (a, b) => a.title.localeCompare(b.title) },
    { title: "Date", dataIndex: "date", key: "date", sorter: (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime() },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      render: status => <Tag color={status === "Active" ? "green" : "volcano"}>{status}</Tag>,
      responsive: ["sm"],
    },
    {
      title: "Action",
      key: "action",
      render: (_, record) => (
        <Space>
          <Button
            icon={<EditOutlined />}
            className="sm:flex hidden"
            onClick={() => handleEdit(record)}
          >
            Edit
          </Button>
          <Button
            icon={<EditOutlined />}
            className="sm:hidden"
            onClick={() => handleEdit(record)}
          />
          <Button
            icon={<DeleteOutlined />}
            className="sm:flex hidden"
            danger
            onClick={() => handleDelete(record)}
          >
            Delete
          </Button>
          <Button
            icon={<DeleteOutlined />}
            className="sm:hidden"
            danger
            onClick={() => handleDelete(record)}
          />
        </Space>
      ),
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 py-12 pt-[100px]">
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        <Breadcrumb
          items={[
            { title: <HomeOutlined />, href: "/" },
            { title: "Admin" },
            { title: "Event & Promotion" },
          ]}
          className="mb-8 text-gray-600"
        />

        <div className="bg-white p-5 rounded-xl shadow-sm mb-6 border border-gray-100">
          <h1 className="text-2xl font-bold text-gray-800 mb-1 mt-3">Event & Promotion</h1>
          <p className="text-gray-500">Manage and view all events & promotions listed below.</p>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-5 gap-3">
            <h2 className="text-xl font-semibold text-gray-800 mb-2 md:mb-0">Event & Promotion List</h2>
            <div className="flex flex-col sm:flex-row sm:items-center sm:gap-2 gap-2">
              <Input
                placeholder="Search title..."
                prefix={<SearchOutlined />}
                value={searchText}
                onChange={e => setSearchText(e.target.value)}
                className="w-full sm:w-64 mb-2 sm:mb-0"
              />
              <Button
                icon={<ReloadOutlined />}
                onClick={() => setSearchText("")}
                className="w-full sm:w-auto mb-2 sm:mb-0"
              >
                Reset
              </Button>
              <Button
                type="primary"
                icon={<PlusOutlined />}
                style={{ backgroundColor: "#00BF63", borderColor: "#00BF63" }}
                className="w-full sm:w-auto"
                onClick={handleCreate}
              >
                Create
              </Button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <Table
              columns={columns}
              dataSource={filteredData}
              pagination={{ pageSize: 5 }}
              bordered
              className="rounded-lg"
              scroll={{ x: "max-content" }}
            />
          </div>
        </div>

        {/* Tailwind Modal dengan Ant Design Input & Button */}
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 px-4">
            <div className="bg-white rounded-xl shadow-lg w-full max-w-md p-6 relative">
              {/* Tombol Close */}
              <button
                onClick={() => setIsModalOpen(false)}
                className="absolute top-3 right-3 text-gray-400 hover:text-gray-700 bg-gray-100/60 rounded-full p-2.5 pt-0.5 pb-1 flex items-center justify-center text-md transition-all duration-200 hover:scale-110"
              >
                ✕
              </button>

              <h2 className="text-xl font-bold mb-4">
                {editingRecord ? "Edit Event/Promotion" : "Create Event/Promotion"}
              </h2>
              <div className="flex flex-col gap-4">
                <div>
                  <label className="block text-gray-700 mb-1 text-left">Title</label>
                  <Input
                    value={modalTitle}
                    onChange={e => setModalTitle(e.target.value)}
                    placeholder="Enter title"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 mb-1 text-left">Date</label>
                  <DatePicker
                    value={modalDate}
                    onChange={date => setModalDate(date)}
                    className="w-full"
                    format="YYYY-MM-DD"
                  />
                </div>
                <div className="flex justify-end gap-2 mt-4">
                  <Button
                    onClick={() => {
                      setModalTitle("");
                      setModalDate(null);
                      setEditingRecord(null); // optional, kalau mau reset editing
                    }}
                  >
                    Reset
                  </Button>

                  <Button type="primary" onClick={handleModalSave}>Save</Button>
                </div>
              </div>
            </div>
          </div>
        )}


      </div>
    </div>
  );
};

export default EventPromotionPage;
