import AdminBody from "../../Component/Admin/AdminBody";
import { IoMdTrendingUp } from "react-icons/io";
import { FiFilter, FiMail, FiShare2, FiBarChart2 } from "react-icons/fi";
import { MdCampaign, MdDescription } from "react-icons/md";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  BarChart,
  Bar,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";

// Website traffic line chart data
const trafficData = [
  { day: "Mon", value: 2500 },
  { day: "Tue", value: 1500 },
  { day: "Wed", value: 10000 },
  { day: "Thu", value: 4000 },
  { day: "Fri", value: 4800 },
  { day: "Sat", value: 3700 },
  { day: "Sun", value: 4200 },
];

// Conversion bar chart data
const conversionData = [
  { month: "Jan", value: 65 },
  { month: "Feb", value: 78 },
  { month: "Mar", value: 82 },
  { month: "Apr", value: 92 },
  { month: "May", value: 88 },
  { month: "Jun", value: 95 },
];

// Pie chart traffic sources
const data = [
  { name: "Search", value: 400, color: "#3b82f6" },
  { name: "Social", value: 300, color: "#a855f7" },
  { name: "Email", value: 200, color: "#22c55e" },
  { name: "Referral", value: 150, color: "#facc15" },
];

// Quick Actions
const quickActions = [
  {
    title: "New Campaign",
    desc: "Create a marketing campaign",
    icon: <MdCampaign />,
    color: "bg-purple-600",
  },
  {
    title: "Send Email",
    desc: "Launch email campaign",
    icon: <FiMail />,
    color: "bg-green-600",
  },
  {
    title: "Social Post",
    desc: "Schedule social media post",
    icon: <FiShare2 />,
    color: "bg-yellow-500",
  },
  {
    title: "Generate Report",
    desc: "Create performance report",
    icon: <MdDescription />,
    color: "bg-violet-500",
  },
];

// Recent Activity
const activities = [
  {
    title: "Summer Sale Campaign",
    status: "success",
    desc: "Campaign performance increased by 15%",
    time: "2 hours ago",
  },
  {
    title: "Newsletter Blast",
    status: "completed",
    desc: "Sent to 12,450 subscribers",
    time: "4 hours ago",
  },
  {
    title: "Instagram Post",
    status: "active",
    desc: "Reached 5,230 users",
    time: "6 hours ago",
  },
  {
    title: "Traffic Surge",
    status: "success",
    desc: "Website traffic up 28%",
    time: "8 hours ago",
  },
];

// Active Campaigns
const campaigns = [
  {
    title: "Summer Sale 2024",
    clicks: "12,450",
    ctr: "3.2%",
    spend: "$2,890",
    status: "Active",
  },
  {
    title: "Brand Awareness",
    clicks: "8,920",
    ctr: "2.8%",
    spend: "$1,650",
    status: "Active",
  },
  {
    title: "Product Launch",
    clicks: "5,380",
    ctr: "4.1%",
    spend: "$980",
    status: "Paused",
  },
];

const Dashboard = () => {
  return (
    <AdminBody
      content={
        <div className="space-y-8 p-6 bg-slate-950 min-h-screen text-white">
          {/* Topbar */}
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-3xl font-bold tracking-wide">
                DigiMark Dashboard
              </h2>
              <p className="text-gray-400 text-sm mt-1">
                Track your campaigns and monitor performance metrics
              </p>
            </div>
            <div className="flex space-x-3">
              <button className="px-4 py-2 bg-slate-900 rounded-lg border border-slate-700 hover:bg-slate-800 transition">
                Last 30 days
              </button>
              <button className="px-4 py-2 bg-slate-900 rounded-lg border border-slate-700 flex items-center gap-2 hover:bg-slate-800 transition">
                <FiFilter /> Filter
              </button>
              <button className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 rounded-lg shadow-md transition">
                Export Report
              </button>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                label: "Total Revenue",
                value: "$52,430",
                change: "+12.5%",
                positive: true,
              },
              {
                label: "Website Visitors",
                value: "24,891",
                change: "+8.2%",
                positive: true,
              },
              {
                label: "Conversion Rate",
                value: "3.24%",
                change: "+0.4%",
                positive: true,
              },
              {
                label: "Click-through Rate",
                value: "2.8%",
                change: "-0.2%",
                positive: false,
              },
            ].map((stat, i) => (
              <div
                key={i}
                className="p-5 bg-gradient-to-br from-slate-900 to-slate-800 rounded-xl shadow-lg flex justify-between items-center hover:scale-105 transition"
              >
                <IoMdTrendingUp size={42} className="text-indigo-400" />
                <div className="text-right">
                  <p className="text-2xl font-bold">{stat.value}</p>
                  <p className="text-sm text-gray-400">{stat.label}</p>
                  <span
                    className={`text-xs font-semibold ${
                      stat.positive ? "text-green-400" : "text-red-400"
                    }`}
                  >
                    {stat.change}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-slate-900 rounded-xl p-6 shadow-lg">
              <h3 className="text-lg font-semibold mb-4">Website Traffic</h3>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={trafficData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                  <XAxis dataKey="day" stroke="#94a3b8" />
                  <YAxis stroke="#94a3b8" />
                  <Tooltip
                    contentStyle={{ background: "#1e293b", border: "0" }}
                  />
                  <Line
                    type="monotone"
                    dataKey="value"
                    stroke="#6366f1"
                    strokeWidth={3}
                    dot={{ r: 5, fill: "#6366f1" }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>

            <div className="bg-slate-900 rounded-xl p-6 shadow-lg">
              <h3 className="text-lg font-semibold mb-4">Conversion Trends</h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={conversionData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                  <XAxis dataKey="month" stroke="#94a3b8" />
                  <YAxis stroke="#94a3b8" />
                  <Tooltip
                    contentStyle={{ background: "#1e293b", border: "0" }}
                  />
                  <Bar dataKey="value" fill="#6366f1" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Traffic Sources / Quick Actions / Recent Activity */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Traffic Sources */}
           <div
  className="relative rounded-xl shadow-md overflow-hidden
  transform transition-all duration-500 ease-out
  hover:scale-[1.04] hover:-translate-y-2 hover:rotate-[1.5deg] 
  hover:shadow-[0_0_25px_rgba(56,189,248,0.7)] cursor-pointer
  bg-slate-900 p-5"
>
  {/* Animated gradient border */}
  <div className="absolute inset-0 rounded-xl p-[2px] bg-gradient-to-r from-cyan-400 via-indigo-500 to-purple-500 animate-spin-slow blur-sm"></div>
  <div className="relative bg-slate-900 rounded-xl p-5">
    <h3 className="font-semibold mb-4">Traffic Sources</h3>
    <ResponsiveContainer width="100%" height={250}>
      <PieChart>
        <Pie
          data={data}
          dataKey="value"
          innerRadius={60}
          outerRadius={100}
          paddingAngle={5}
        >
          {data.map((entry, index) => (
            <Cell key={index} fill={entry.color} />
          ))}
        </Pie>
      </PieChart>
    </ResponsiveContainer>
  </div>
</div>


            {/* Quick Actions */}
            <div className="bg-slate-900 rounded-xl p-5 shadow-md">
              <h3 className="font-semibold mb-4 flex items-center gap-2">
                ⚡ Quick Actions
              </h3>
              <div className="grid grid-cols-2 gap-5">
                {quickActions.map((action, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <div
                      className={`p-3 rounded-full ${action.color} text-white text-lg`}
                    >
                      {action.icon}
                    </div>
                    <div>
                      <h4 className="font-medium">{action.title}</h4>
                      <p className="text-sm text-slate-400">{action.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Activity */}
            <div className="bg-slate-900 rounded-xl p-5 shadow-md">
              <h3 className="font-semibold mb-4">Recent Activity</h3>
              <div className="space-y-4">
                {activities.map((act, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <div className="text-lg">
                      <FiBarChart2 />
                    </div>
                    <div>
                      <h4 className="font-medium flex items-center gap-2">
                        {act.title}
                        <span
                          className={`text-xs px-2 py-0.5 rounded-full ${
                            act.status === "success"
                              ? "bg-green-600"
                              : act.status === "completed"
                              ? "bg-blue-600"
                              : act.status === "active"
                              ? "bg-yellow-600"
                              : "bg-slate-600"
                          }`}
                        >
                          {act.status}
                        </span>
                      </h4>
                      <p className="text-sm text-slate-400">{act.desc}</p>
                      <span className="text-xs text-slate-500">
                        {act.time}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Active Campaigns */}
          <div className="bg-slate-900 rounded-xl p-5 shadow-md">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-semibold">Active Campaigns</h3>
              <button className="px-3 py-1 bg-slate-800 text-sm rounded-lg hover:bg-slate-700">
                View All
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {campaigns.map((camp, idx) => (
                <div
                  key={idx}
                  className="bg-indigo-500 rounded-xl p-4 flex flex-col gap-2"
                >
                  <div className="flex justify-between items-center">
                    <h4 className="font-medium">{camp.title}</h4>
                    <span
                      className={`px-2 py-0.5 text-xs rounded-full ${
                        camp.status === "Active"
                          ? "bg-green-600"
                          : "bg-yellow-600"
                      }`}
                    >
                      {camp.status}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm text-slate-300">
                    <span>Clicks</span>
                    <span className="font-semibold">{camp.clicks}</span>
                  </div>
                  <div className="flex justify-between text-sm text-slate-300">
                    <span>CTR</span>
                    <span className="font-semibold">{camp.ctr}</span>
                  </div>
                  <div className="flex justify-between text-sm text-slate-300">
                    <span>Spend</span>
                    <span className="font-semibold">{camp.spend}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      }
    />
  );
};

export default Dashboard;
