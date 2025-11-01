import React, { useState, useEffect } from "react";
import { Table, Input, Button, Space, Tag, Breadcrumb } from "antd";
import { SearchOutlined, ReloadOutlined, HomeOutlined, UserAddOutlined } from "@ant-design/icons";
import type { ColumnsType } from "antd/es/table";


interface UserData {
  key: number;
  name: string;
  email: string;
  role: string;
  status: string;
  in_adult: number;
  in_child: number;
  in_date: Date;
  in_date_out: Date;
  in_from: string;
  in_to: string;
  in_service: string;
}

const DashboardPage: React.FC = () => {
  const [data, setData] = useState<UserData[]>([]);
  const [searchText, setSearchText] = useState("");

  useEffect(() => {
    // ✅ Simulasi data (nanti bisa diganti dari API)
setData([
  {
    key: 1,
    name: "John Doe",
    email: "john@example.com",
    role: "Admin",
    status: "Active",
    in_adult: 2,
    in_child: 1,
    in_date: new Date("2025-11-01"),
    in_date_out: new Date("2025-11-05"),
    in_from: "Ngurah Rai International Airport",
    in_to: "The Mulia Resort, Nusa Dua",
    in_service: "airport_hotel_transfer",
  },
  {
    key: 2,
    name: "Jane Smith",
    email: "jane@example.com",
    role: "Editor",
    status: "Pending",
    in_adult: 1,
    in_child: 0,
    in_date: new Date("2025-11-02"),
    in_date_out: new Date("2025-11-03"),
    in_from: "The Kayon Resort, Ubud",
    in_to: "Ngurah Rai International Airport",
    in_service: "hotel_transfer",
  },
  {
    key: 3,
    name: "Michael Tan",
    email: "michael@example.com",
    role: "Viewer",
    status: "Closed",
    in_adult: 3,
    in_child: 2,
    in_date: new Date("2025-10-28"),
    in_date_out: new Date("2025-10-30"),
    in_from: "Aston Canggu Beach Resort",
    in_to: "Seminyak Village",
    in_service: "property_tour_service",
  },
  {
    key: 4,
    name: "Lisa Wong",
    email: "lisa@example.com",
    role: "Admin",
    status: "Active",
    in_adult: 4,
    in_child: 0,
    in_date: new Date("2025-10-29"),
    in_date_out: new Date("2025-10-31"),
    in_from: "Melia Bali Hotel",
    in_to: "Tanah Lot Temple",
    in_service: "tours_sightseeing",
  },
]);
  }, []);

  const filteredData = data.filter(
    (item) =>
      item.name.toLowerCase().includes(searchText.toLowerCase()) ||
      item.email.toLowerCase().includes(searchText.toLowerCase())
  );

  const handleAssign = (key: number) => {
  console.log("Assign clicked for record with key:", key);
  // bisa buka modal / update state untuk assign staff
};

const columns: ColumnsType<UserData> = [
  {
    title: "Name",
    dataIndex: "name",
    key: "name",
    sorter: (a, b) => a.name.localeCompare(b.name),
  },
  {
    title: "Service",
    dataIndex: "in_service",
    key: "in_service",
    render: (service) => service.replace(/_/g, " "), // misal "airport_hotel_transfer" -> "airport hotel transfer"
  },
  {
    title: "Check-in Date",
    dataIndex: "in_date",
    key: "in_date",
    render: (date: Date) => date.toLocaleDateString(), // format sesuai locale
  },
{
  title: "Action",
  key: "action",
  render: (_, record) => (
    <button
      className="flex items-center gap-2 px-3 py-1 rounded border border-green-300 bg-green-100 hover:bg-green-200 transition-all border-none"
      onClick={() => handleAssign(record.key)}
    >
      <UserAddOutlined />
      Assign
    </button>
  ),
}
];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 py-12 pt-[100px]">
      <div className="max-w-6xl mx-auto px-4 md:px-6">

        {/* ✅ Breadcrumb */}
        <Breadcrumb
          items={[
            { title: <HomeOutlined />, href: "/" },
            { title: "Admin" },
            { title: "Dashboard" },
          ]}
          className="mb-8 text-gray-600"
        />

        {/* ✅ Title */}
        <div className="bg-white p-5 rounded-xl shadow-sm mb-6 border border-gray-100">
          <h1 className="text-2xl font-bold text-gray-800 mb-1 mt-3">Dashboard</h1>
          <p className="text-gray-500">Welcome back, here’s all recent customer service entries are listed below</p>
        </div>

        {/* ✅ Table Card */}
        <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-5 gap-3">
            <h2 className="text-xl font-semibold text-gray-800">Customer Requests</h2>

            <Space>
              <Input
                placeholder="Search name or email..."
                prefix={<SearchOutlined />}
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                className="w-64"
              />
              <Button icon={<ReloadOutlined />} onClick={() => setSearchText("")}>
                Reset
              </Button>
            </Space>
          </div>

          <Table
            columns={columns}
            dataSource={filteredData}
            pagination={{ pageSize: 5 }}
            bordered
            className="rounded-lg overflow-hidden"
          />
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
