import React, { useState } from "react";
import {
  Form,
  Input,
  Select,
  DatePicker,
  Button,
  Card,
  Steps,
  message,
} from "antd";
import {
  CalendarOutlined,
  UserOutlined,
  MailOutlined,
  PhoneOutlined,
} from "@ant-design/icons";
import { ChevronDown } from "lucide-react";
import dayjs from "dayjs";

const { Option } = Select;
const { TextArea } = Input;
const { RangePicker } = DatePicker;

const BookingForm: React.FC = () => {
  const [form] = Form.useForm();
  const [current, setCurrent] = useState(0);

  const destinations = [
    { value: "airport_hotel_transfer", label: "Airport & Hotel Transfer" },
    { value: "wedding_service", label: "Wedding Service" },
    { value: "tours_sightseeing", label: "Tours / Sightseeing" },
  ];

  const handleFinish = (values: any) => {
    console.log("Form Submitted:", values);
    message.success("Booking request submitted!");
  };

  const next = () => setCurrent(current + 1);
  const prev = () => setCurrent(current - 1);

  const steps = [
    {
      title: "Tour & Dates",
      content: (
        <>
          {/* Destination */}
          <div className="mb-3">
            <label className="block text-gray-700 font-medium mb-2 text-left">
              Services
            </label>
            <Select
              showSearch
              placeholder="Which service would you like to choose?"
              value={"tours_sightseeing"}
              className="w-full text-left"
              suffixIcon={<ChevronDown className="text-gray-400 w-5 h-5" />}
              getPopupContainer={(triggerNode) => triggerNode.parentNode}
              optionFilterProp="label"
              options={destinations.map((dest) => ({
                value: dest.value,
                label: dest.label,
                disabled: dest.value === "tours_sightseeing",
              }))}
              disabled
            />
          </div>


          {/* Package */}
          <div className="mb-3">
            <label className="block text-gray-700 font-medium mb-2 text-left">
              Package
            </label>
            <textarea
              rows={3}
              value="Explore the Icons. Discover the Beauty"
              disabled
              className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-gray-100 text-gray-700 focus:outline-none focus:ring-2 focus:ring-teal-500"
            />
          </div>


          {/* Pickup & Destination */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-0">
            <Form.Item
              label="Pickup Place"
              name="pickupPlace"
              rules={[{ required: true, message: "Please enter pickup place" }]}
            >
              <Input placeholder="Enter pickup location" />
            </Form.Item>

            <Form.Item
              label="Destination Place"
              name="destinationPlace"
              rules={[{ required: true, message: "Please enter destination place" }]}
            >
              <Input placeholder="Enter destination location" />
            </Form.Item>
          </div>

          {/* Date Range */}
          <div className="mb-6">
            <label className="block mb-2 text-left font-medium">
              From & To
            </label>
            <RangePicker
              format="DD/MM/YYYY"
              className="w-full"
              getPopupContainer={(triggerNode) =>
                triggerNode.parentNode as HTMLElement
              }
            />
          </div>
        </>
      ),
    },
    {
      title: "Travelers",
      content: (
        <>
          {/* Travelers Section */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Adults */}
            <Form.Item
              label="Adults"
              name="adults"
              rules={[{ required: true, message: "Please select number of adults" }]}
            >
              <Select placeholder="Select adults" className="text-left">
                <Option value="1">1 </Option>
                <Option value="2">2 </Option>
                <Option value="3">3 </Option>
                <Option value="4">4 </Option>
                <Option value="5">5 </Option>
                <Option value="6+">6+ </Option>
              </Select>
            </Form.Item>

            {/* Children */}
            <Form.Item
              label="Children"
              name="children"
              rules={[{ required: true, message: "Please select number of children" }]}
            >
              <Select placeholder="Select children" className="text-left">
                <Option value="0">0</Option>
                <Option value="1">1 </Option>
                <Option value="2">2 </Option>
                <Option value="3">3 </Option>
                <Option value="4">4 </Option>
                <Option value="5">5 </Option>
                <Option value="6+">6+ </Option>
              </Select>
            </Form.Item>
          </div>

          {/* Contact Info */}
          <Form.Item
            label="Full Name"
            name="fullName"
            rules={[{ required: true, message: "Please enter your full name" }]}
          >
            <Input placeholder="Your full name" prefix={<UserOutlined />} />
          </Form.Item>

          <Form.Item
            label="Email Address"
            name="email"
            rules={[
              { required: true, message: "Please enter your email" },
              { type: "email", message: "Please enter a valid email" },
            ]}
          >
            <Input placeholder="you@example.com" prefix={<MailOutlined />} />
          </Form.Item>

          <Form.Item
            label="Phone Number"
            name="phone"
            rules={[{ required: true, message: "Please enter your phone number" }]}
          >
            <Input placeholder="+62..." prefix={<PhoneOutlined />} />
          </Form.Item>

          <Form.Item label="Special Requests" name="specialRequests">
            <TextArea
              rows={4}
              placeholder="Any special requests, dietary needs, or questions..."
            />
          </Form.Item>
        </>
      ),
    },
  ];

return (
  <Card
    title={
      <div className="text-center">
        <span className="text-2xl font-semibold text-gray-700">
          Booking Form
        </span>
      </div>
    }
    bordered={false}
    className="shadow-lg rounded-2xl border border-gray-100 bg-gray-50"
  >
    {/* Steps - dibikin rata tengah */}
    <div className="flex justify-center">
      <Steps
        current={current}
        items={steps.map((s) => ({ title: s.title }))}
        className="mb-8 w-full max-w-md"
      />
    </div>

    <Form
      layout="vertical"
      form={form}
      onFinish={handleFinish}
      requiredMark={false}
    >
      {steps[current].content}

      <div className="flex justify-between mt-6">
        {current > 0 && (
          <Button onClick={prev} className="rounded-lg">
            Previous
          </Button>
        )}
        {current < steps.length - 1 && (
          <Button
            type="primary"
            onClick={next}
            className="bg-teal-600 hover:bg-teal-700 rounded-lg"
          >
            Next
          </Button>
        )}
        {current === steps.length - 1 && (
          <Button
            type="primary"
            htmlType="submit"
            className="bg-teal-600 hover:bg-teal-700 rounded-lg"
          >
            Submit
          </Button>
        )}
      </div>
    </Form>
  </Card>
);

};

export default BookingForm;
