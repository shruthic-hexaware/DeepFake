 
// import {
//   LayoutDashboard,
//   Users,
//   ScanFace,
//   ShieldAlert,
//   ClipboardCheck,
//   FileText,
//   Settings,
//   Search,
//   Bell,
//   ShieldCheck,
//   ArrowUpRight,
//   ArrowDownRight,
//   MoreHorizontal,
//   Fingerprint,
//   Eye,
//   CircleAlert,
//   CheckCircle2,
//   Clock3,
//   Menu,
// } from "lucide-react";
 
// import "./App.css";
 
// const applications = [
//   {
//     id: "APP-1042",
//     name: "Arun Kumar",
//     email: "arun.k@email.com",
//     initials: "AK",
//     color: "purple",
//     date: "Nov 27, 2026",
//     risk: 12,
//     status: "Verified",
//   },
//   {
//     id: "APP-1041",
//     name: "Priya Sharma",
//     email: "priya.s@email.com",
//     initials: "PS",
//     color: "pink",
//     date: "Nov 27, 2026",
//     risk: 82,
//     status: "Flagged",
//   },
//   {
//     id: "APP-1040",
//     name: "Rahul Verma",
//     email: "rahul.v@email.com",
//     initials: "RV",
//     color: "blue",
//     date: "Nov 26, 2026",
//     risk: 46,
//     status: "Review",
//   },
//   {
//     id: "APP-1039",
//     name: "Sneha Patel",
//     email: "sneha.p@email.com",
//     initials: "SP",
//     color: "orange",
//     date: "Nov 26, 2026",
//     risk: 8,
//     status: "Verified",
//   },
//   {
//     id: "APP-1038",
//     name: "Karthik Raj",
//     email: "karthik.r@email.com",
//     initials: "KR",
//     color: "green",
//     date: "Nov 25, 2026",
//     risk: 71,
//     status: "Review",
//   },
// ];
 
// const navigation = [
//   { label: "Dashboard", icon: LayoutDashboard },
//   { label: "Applications", icon: Users },
//   { label: "Identity Analysis", icon: ScanFace },
//   { label: "Risk Intelligence", icon: ShieldAlert },
//   { label: "Review Queue", icon: ClipboardCheck },
//   { label: "Audit Logs", icon: FileText },
// ];
 
// function Sidebar() {
//   return (
//     <aside className="sidebar">
//       <div className="brand">
//         <div className="brand-icon">
//           <ShieldCheck size={23} />
//         </div>
 
//         <div>
//           <h2>IDGuard <span>AI</span></h2>
//           <p>IDENTITY DEFENSE</p>
//         </div>
//       </div>
 
//       <div className="workspace">
//         <div className="workspace-icon">ID</div>
//         <div>
//           <strong>Security Workspace</strong>
//           <small>Identity Operations</small>
//         </div>
//         <MoreHorizontal size={18} />
//       </div>
 
//       <p className="nav-heading">WORKSPACE</p>
 
//       <nav className="navigation">
//         {navigation.map((item, index) => {
//           const Icon = item.icon;
 
//           return (
//             <a
//               href="#"
//               key={item.label}
//               className={`nav-item ${index === 0 ? "active" : ""}`}
//             >
//               <Icon size={19} />
//               <span>{item.label}</span>
//               {item.label === "Review Queue" && (
//                 <span className="nav-count">5</span>
//               )}
//             </a>
//           );
//         })}
//       </nav>
 
//       <div className="sidebar-bottom">
//         <a href="#" className="nav-item">
//           <Settings size={19} />
//           <span>Settings</span>
//         </a>
 
//         <div className="sidebar-profile">
//           <div className="profile-avatar">DR</div>
//           <div className="profile-info">
//             <strong>Security Admin</strong>
//             <small>Administrator</small>
//           </div>
//           <MoreHorizontal size={18} />
//         </div>
//       </div>
//     </aside>
//   );
// }
 
// function Topbar() {
//   return (
//     <header className="topbar">
//       <button className="mobile-menu">
//         <Menu size={21} />
//       </button>
 
//       <div className="breadcrumb">
//         <span>Workspace</span>
//         <span className="breadcrumb-separator">/</span>
//         <strong>Dashboard</strong>
//       </div>
 
//       <div className="topbar-actions">
//         <div className="search-box">
//           <Search size={17} />
//           <input placeholder="Search applications..." />
//           <kbd>⌘ K</kbd>
//         </div>
 
//         <button className="icon-button notification">
//           <Bell size={19} />
//           <span></span>
//         </button>
 
//         <div className="top-avatar">DR</div>
//       </div>
//     </header>
//   );
// }
 
// function StatCard({
//   title,
//   value,
//   change,
//   positive,
//   icon: Icon,
//   iconClass,
// }) {
//   return (
//     <div className="stat-card">
//       <div className="stat-top">
//         <span>{title}</span>
//         <div className={`stat-icon ${iconClass}`}>
//           <Icon size={19} />
//         </div>
//       </div>
 
//       <div className="stat-value">{value}</div>
 
//       <div className="stat-footer">
//         <span className={`stat-change ${positive ? "positive" : "negative"}`}>
//           {positive ? (
//             <ArrowUpRight size={15} />
//           ) : (
//             <ArrowDownRight size={15} />
//           )}
//           {change}
//         </span>
 
//         <span className="stat-period">vs. last week</span>
//       </div>
//     </div>
//   );
// }
 
// function RiskChart() {
//   const bars = [
//     { day: "Mon", height: 42 },
//     { day: "Tue", height: 65 },
//     { day: "Wed", height: 50 },
//     { day: "Thu", height: 78 },
//     { day: "Fri", height: 56 },
//     { day: "Sat", height: 90 },
//     { day: "Sun", height: 68 },
//   ];
 
//   return (
//     <div className="chart-card">
//       <div className="card-heading">
//         <div>
//           <h3>Verification activity</h3>
//           <p>Application processing overview</p>
//         </div>
 
//         <select defaultValue="7days">
//           <option value="7days">Last 7 days</option>
//           <option value="30days">Last 30 days</option>
//         </select>
//       </div>
 
//       <div className="chart-summary">
//         <div>
//           <strong>1,284</strong>
//           <span>Applications processed</span>
//         </div>
 
//         <div className="chart-legend">
//           <span><i className="legend-dot verified-dot"></i>Verified</span>
//           <span><i className="legend-dot flagged-dot"></i>Flagged</span>
//         </div>
//       </div>
 
//       <div className="chart">
//         <div className="chart-grid">
//           <div className="chart-row">
//             <span>1000</span>
//             <div></div>
//           </div>
//           <div className="chart-row">
//             <span>750</span>
//             <div></div>
//           </div>
//           <div className="chart-row">
//             <span>500</span>
//             <div></div>
//           </div>
//           <div className="chart-row">
//             <span>250</span>
//             <div></div>
//           </div>
//           <div className="chart-row">
//             <span>0</span>
//             <div></div>
//           </div>
//         </div>
 
//         <div className="chart-bars">
//           {bars.map((bar, index) => (
//             <div className="bar-column" key={bar.day}>
//               <div className="bar-wrapper">
//                 <div
//                   className="bar-verified"
//                   style={{ height: `${bar.height}%` }}
//                 >
//                   <div
//                     className="bar-flagged"
//                     style={{
//                       height: `${index % 2 === 0 ? 18 : 26}%`,
//                     }}
//                   ></div>
//                 </div>
//               </div>
//               <span className="bar-label">{bar.day}</span>
//             </div>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// }
 
// function RiskDistribution() {
//   return (
//     <div className="distribution-card">
//       <div className="card-heading">
//         <div>
//           <h3>Risk distribution</h3>
//           <p>Applicant risk classification</p>
//         </div>
//         <MoreHorizontal size={19} className="muted-icon" />
//       </div>
 
//       <div className="risk-donut">
//         <div className="donut-inner">
//           <strong>1,284</strong>
//           <span>Total applicants</span>
//         </div>
//       </div>
 
//       <div className="distribution-list">
//         <div className="distribution-row">
//           <span><i className="legend-dot low-dot"></i>Low risk</span>
//           <strong>68%</strong>
//         </div>
//         <div className="distribution-row">
//           <span><i className="legend-dot medium-dot"></i>Medium risk</span>
//           <strong>22%</strong>
//         </div>
//         <div className="distribution-row">
//           <span><i className="legend-dot high-dot"></i>High risk</span>
//           <strong>10%</strong>
//         </div>
//       </div>
//     </div>
//   );
// }
 
// function ApplicationTable() {
//   return (
//     <div className="applications-card">
//       <div className="card-heading application-heading">
//         <div>
//           <h3>Recent applications</h3>
//           <p>Monitor identity verification outcomes</p>
//         </div>
 
//         <button className="view-all">View all <ArrowUpRight size={15} /></button>
//       </div>
 
//       <div className="table-wrapper">
//         <table>
//           <thead>
//             <tr>
//               <th>APPLICANT</th>
//               <th>APPLICATION ID</th>
//               <th>DATE</th>
//               <th>RISK SCORE</th>
//               <th>STATUS</th>
//               <th></th>
//             </tr>
//           </thead>
 
//           <tbody>
//             {applications.map((app) => (
//               <tr key={app.id}>
//                 <td>
//                   <div className="applicant-cell">
//                     <div className={`applicant-avatar ${app.color}`}>
//                       {app.initials}
//                     </div>
//                     <div>
//                       <strong>{app.name}</strong>
//                       <small>{app.email}</small>
//                     </div>
//                   </div>
//                 </td>
 
//                 <td className="id-cell">{app.id}</td>
 
//                 <td className="date-cell">{app.date}</td>
 
//                 <td>
//                   <div className="risk-score">
//                     <div className="risk-track">
//                       <div
//                         className={`risk-fill ${
//                           app.risk >= 70
//                             ? "high"
//                             : app.risk >= 40
//                               ? "medium"
//                               : "low"
//                         }`}
//                         style={{ width: `${app.risk}%` }}
//                       ></div>
//                     </div>
//                     <span>{app.risk}</span>
//                   </div>
//                 </td>
 
//                 <td>
//                   <span
//                     className={`status ${
//                       app.status === "Verified"
//                         ? "status-verified"
//                         : app.status === "Flagged"
//                           ? "status-flagged"
//                           : "status-review"
//                     }`}
//                   >
//                     {app.status === "Verified" && <CheckCircle2 size={14} />}
//                     {app.status === "Flagged" && <CircleAlert size={14} />}
//                     {app.status === "Review" && <Clock3 size={14} />}
//                     {app.status}
//                   </span>
//                 </td>
 
//                 <td>
//                   <button className="table-action">
//                     <MoreHorizontal size={19} />
//                   </button>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// }
 
// function QuickActions() {
//   return (
//     <div className="quick-actions">
//       <div className="quick-action">
//         <div className="quick-icon purple-bg">
//           <Fingerprint size={20} />
//         </div>
//         <div>
//           <strong>Identity checks</strong>
//           <small>Face and document verification</small>
//         </div>
//        <ArrowUpRight size={17} />
//       </div>
 
//       <div className="quick-action">
//         <div className="quick-icon orange-bg">
//           <Eye size={20} />
//         </div>
//         <div>
//           <strong>Deepfake detection</strong>
//           <small>Media authenticity analysis</small>
//         </div>
//         <ArrowUpRight size={17} />
//       </div>
 
//       <div className="quick-action">
//         <div className="quick-icon red-bg">
//           <ShieldAlert size={20} />
//         </div>
//         <div>
//           <strong>Fraud signals</strong>
//           <small>Review suspicious indicators</small>
//         </div>
//         <ArrowUpRight size={17} />
//       </div>
//     </div>
//   );
// }
 
// function App() {
//   return (
//     <div className="dashboard-layout">
//       <Sidebar />
 
//       <main className="main-area">
//         <Topbar />
 
//         <div className="dashboard-content">
//           <div className="welcome-section">
//             <div>
//               <h1>Dashboard</h1>
//               <p>
//                 Monitor identity verification, fraud signals and onboarding
//                 activity.
//               </p>
//             </div>
 
//             <button className="date-button">
//               <Clock3 size={16} />
//               Last 7 days
//             </button>
//           </div>
 
//           <div className="stats-grid">
//             <StatCard
//               title="Total applications"
//               value="1,284"
//               change="+12.8%"
//               positive={true}
//               icon={Users}
//               iconClass="purple-icon"
//             />
 
//             <StatCard
//               title="Verified"
//               value="872"
//               change="+8.4%"
//               positive={true}
//               icon={ShieldCheck}
//               iconClass="green-icon"
//             />
 
//             <StatCard
//               title="Flagged applications"
//               value="128"
//               change="+4.2%"
//               positive={false}
//               icon={ShieldAlert}
//               iconClass="red-icon"
//             />

             
//             <StatCard
//               title="Pending review"
//               value="54"
//               change="-2.6%"
//               positive={true}
//               icon={ClipboardCheck}
//               iconClass="orange-icon"
//             />
//           </div>
 
//           <div className="analytics-grid">
//             <RiskChart />
//             <RiskDistribution />
//           </div>
 
//           <div className="bottom-grid">
//             <ApplicationTable />
 
//             <div className="quick-panel">
//               <div className="card-heading">
//                 <div>
//                   <h3>Security intelligence</h3>
//                   <p>Verification modules</p>
//                 </div>
//               </div>
 
//               <QuickActions />
//             </div>
//           </div>
 
//           <footer className="dashboard-footer">
//             <span>
//               <ShieldCheck size={15} />
//               IDGuard AI · Identity Defense Platform
//             </span>
//             <span>Prototype dashboard · Sample data</span>
//           </footer>
//         </div>
//       </main>
//     </div>
//   );
// }
 
// export default App;


 
// import { useState } from "react";
// import {
//   ShieldCheck,
//   LayoutDashboard,
//   Users,
//   FileCheck,
//   Settings,
//   Bell,
//   Search,
//   Plus,
//   ArrowLeft,
//   UserRound,
// } from "lucide-react";
// import "./App.css";
 
// function App() {
//   const [showForm, setShowForm] = useState(false);
//   const [applicants, setApplicants] = useState([]);
//   const [formData, setFormData] = useState({
//     fullName: "",
//     email: "",
//     phone: "",
//     dob: "",
//     purpose: "Account Opening",
//   });
 
//   const handleChange = (e) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value,
//     });
//   };
 
//   const handleSubmit = (e) => {
//     e.preventDefault();
 
//     const newApplicant = {
//       ...formData,
//       id: "IDG-" + Date.now().toString().slice(-6),
//       status: "Pending Verification",
//     };
 
//     setApplicants((prev) => [newApplicant, ...prev]);
 
//     alert("Application created successfully!");
 
//     setFormData({
//       fullName: "",
//       email: "",
//       phone: "",
//       dob: "",
//       purpose: "Account Opening",
//     });
 
//     setShowForm(false);
//   };
 
//   return (
//     <div className="app-container">
//       <aside className="sidebar">
//         <div className="brand">
//           <ShieldCheck size={30} />
//           <span>IDGuard AI</span>
//         </div>
 
//         <p className="menu-label">MAIN MENU</p>
 
//         <div className="nav-item active">
//           <LayoutDashboard size={19} />
//           Dashboard
//         </div>
 
//         <div className="nav-item">
//           <Users size={19} />
//           Applicants
//         </div>
 
//         <div className="nav-item">
//           <FileCheck size={19} />
//           Verification
//         </div>
 
//         <div className="nav-item">
//           <Settings size={19} />
//           Settings
//         </div>
 
//         <div className="sidebar-bottom">
//           <ShieldCheck size={22} />
//           <div>
//             <strong>Identity Protection</strong>
//             <p>AI-powered verification</p>
//           </div>
//         </div>
//       </aside>
 
//       <main className="main-content">
//         <header className="topbar">
//           <div className="search-box">
//             <Search size={18} />
//             <input placeholder="Search applications..." />
//           </div>
 
//           <div className="topbar-right">
//             <Bell size={20} />
//             <div className="profile">
//               <UserRound size={20} />
//               <span>Admin</span>
//             </div>
//           </div>
//         </header>
 
//         {showForm ? (
//           <section className="form-page">
//             <button
//               className="back-button"
//               onClick={() => setShowForm(false)}
//             >
//               <ArrowLeft size={18} />
//               Back to Dashboard
//             </button>
 
//             <div className="form-heading">
//               <h1>New Applicant</h1>
//               <p>
//                 Enter applicant information to initiate digital
//                 identity verification.
//               </p>
//             </div>
 
//             <form className="applicant-form" onSubmit={handleSubmit}>
//               <div className="form-section-title">
//                 <UserRound size={20} />
//                 Applicant Information
//               </div>
 
//               <div className="form-grid">
//                 <div className="form-group">
//                   <label>Full Name</label>
//                   <input
//                     name="fullName"
//                     value={formData.fullName}
//                     onChange={handleChange}
//                     placeholder="Enter full name"
//                     required
//                   />
//                 </div>
 
//                 <div className="form-group">
//                   <label>Email Address</label>
//                   <input
//                     type="email"
//                     name="email"
//                     value={formData.email}
//                     onChange={handleChange}
//                     placeholder="example@email.com"
//                     required
//                   />
//                 </div>
 
//                 <div className="form-group">
//                   <label>Phone Number</label>
//                   <input
//                     type="tel"
//                     name="phone"
//                     value={formData.phone}
//                     onChange={handleChange}
//                     placeholder="Enter phone number"
//                     pattern="[0-9]{10}"
//                     maxLength={10}
//                     required
//                   />
//                 </div>
 
//                 <div className="form-group">
//                   <label>Date of Birth</label>
//                   <input
//                     type="date"
//                     name="dob"
//                     value={formData.dob}
//                     onChange={handleChange}
//                     required
//                   />
//                 </div>
 
//                 <div className="form-group full-width">
//                   <label>Verification Purpose</label>
//                   <select
//                     name="purpose"
//                     value={formData.purpose}
//                     onChange={handleChange}
//                   >
//                     <option value="Account Opening">
//                       Account Opening
//                     </option>
//                     <option value="Loan Application">
//                       Loan Application
//                     </option>
//                     <option value="Insurance Registration">
//                       Insurance Registration
//                     </option>
//                     <option value="Digital KYC">
//                       Digital KYC
//                     </option>
//                     <option value="Other">Other</option>
//                   </select>
//                 </div>
//               </div>
 
//               <div className="form-note">
//                 <ShieldCheck size={20} />
//                 <p>
//                   Applicant information will be used as input for the
//                   identity verification workflow. AI-generated
//                   assessments will require appropriate review.
//                 </p>
//               </div>
 
//               <div className="form-actions">
//                 <button
//                   type="button"
//                   className="cancel-button"
//                   onClick={() => setShowForm(false)}
//                 >
//                   Cancel
//                 </button>
 
//                 <button type="submit" className="submit-button">
//                   Create Application
//                 </button>
//               </div>
//             </form>
//           </section>
//         ) : (
//           <section className="dashboard">
//             <div className="page-heading">
//               <div>
//                 <h1>Dashboard</h1>
//                 <p>
//                   Identity verification and fraud intelligence overview.
//                 </p>
//               </div>
 
//               <button
//                 className="new-application-button"
//                 onClick={() => setShowForm(true)}
//               >
//                 <Plus size={18} />
//                 New Application
//               </button>
//             </div>
 
//             <div className="stats-grid">
//               <div className="stat-card">
//                 <p>Total Applications</p>
//                 <h2>{applicants.length}</h2>
//                 <span>Created in this session</span>
//               </div>
 
//               <div className="stat-card">
//                 <p>Pending Verification</p>
//                 <h2>{applicants.length}</h2>
//                 <span>Awaiting analysis</span>
//               </div>
 
//               <div className="stat-card">
//                 <p>Approved</p>
//                 <h2>0</h2>
//                 <span>Demo data</span>
//               </div>
 
//               <div className="stat-card">
//                 <p>Flagged Cases</p>
//                 <h2>0</h2>
//                 <span>Demo data</span>
//               </div>
//             </div>
 
//             <div className="table-card">
//               <div className="table-heading">
//                 <h2>Recent Applications</h2>
 
//                 <button
//                   className="small-add-button"
//                   onClick={() => setShowForm(true)}
//                 >
//                   <Plus size={16} />
//                   Add Applicant
//                 </button>
//               </div>
 
//               {applicants.length === 0 ? (
//                 <div className="empty-state">
//                   <Users size={40} />
//                   <h3>No applications yet</h3>
//                   <p>
//                     Create your first applicant to start the
//                     IDGuard AI workflow.
//                   </p>
//                   <button
//                     className="new-application-button"
//                     onClick={() => setShowForm(true)}
//                   >
//                     <Plus size={18} />
//                     Create First Application
//                   </button>
//                 </div>
//               ) : (
//                 <div className="table-wrapper">
//                   <table>
//                     <thead>
//                       <tr>
//                         <th>Application ID</th>
//                         <th>Applicant</th>
//                         <th>Email</th>
//                         <th>Purpose</th>
//                         <th>Status</th>
//                       </tr>
//                     </thead>
 
//                     <tbody>
//                       {applicants.map((applicant) => (
//                         <tr key={applicant.id}>
//                           <td>{applicant.id}</td>
//                           <td>{applicant.fullName}</td>
//                           <td>{applicant.email}</td>
//                           <td>{applicant.purpose}</td>
//                           <td>
//                             <span className="status-badge">
//                               {applicant.status}
//                             </span>
//                           </td>
//                         </tr>
//                       ))}
//                     </tbody>
//                   </table>
//                 </div>
//               )}
//             </div>
//           </section>
//         )}
//       </main>
//     </div>
//   );
// }
 
// export default App;

// import { useState } from "react";
// import {
//   ShieldCheck,
//   LayoutDashboard,
//   Users,
//   FileCheck,
//   Settings,
//   Bell,
//   Search,
//   Plus,
//   ArrowLeft,
//   UserRound,
//   Upload,
//   FileText,
//   Image,
//   Video,
//   Trash2,
// } from "lucide-react";
// import "./App.css";
 
// function App() {
//   const [showForm, setShowForm] = useState(false);
//   const [showUpload, setShowUpload] = useState(false);
//   const [selectedApplicant, setSelectedApplicant] = useState(null);
//   const [applicants, setApplicants] = useState([]);
 
//   const [formData, setFormData] = useState({
//     fullName: "",
//     email: "",
//     phone: "",
//     dob: "",
//     purpose: "Account Opening",
//   });
 
//   const [files, setFiles] = useState({
//     document: null,
//     selfie: null,
//     video: null,
//   });
 
//   const [uploadMessage, setUploadMessage] = useState("");
 
//   const handleChange = (e) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value,
//     });
//   };
 
//   const handleSubmit = (e) => {
//     e.preventDefault();
 
//     const newApplicant = {
//       ...formData,
//       id: "IDG-" + Date.now().toString().slice(-6),
//       status: "Pending Verification",
//     };
 
//     setApplicants((prev) => [newApplicant, ...prev]);
 
//     setFormData({
//       fullName: "",
//       email: "",
//       phone: "",
//       dob: "",
//       purpose: "Account Opening",
//     });
 
//     setShowForm(false);
//   };
 
//   const openUploadPage = (applicant) => {
//     setSelectedApplicant(applicant);
//     setFiles({
//       document: null,
//       selfie: null,
//       video: null,
//     });
//     setUploadMessage("");
//     setShowForm(false);
//     setShowUpload(true);
//   };
 
//   const handleFileChange = (type, file) => {
//     setUploadMessage("");
 
//     if (!file) return;
 
//     const sizeLimits = {
//       document: 10,
//       selfie: 5,
//       video: 50,
//     };
 
//     const allowedTypes = {
//       document: ["image/jpeg", "image/png", "application/pdf"],
//       selfie: ["image/jpeg", "image/png"],
//       video: ["video/mp4", "video/webm", "video/quicktime"],
//     };
 
//     if (!allowedTypes[type].includes(file.type)) {
//       setUploadMessage("Invalid file format. Please select a supported file.");
//       return;
//     }
 
//     if (file.size > sizeLimits[type] * 1024 * 1024) {
//       setUploadMessage(
//         `File is too large. Maximum size is ${sizeLimits[type]} MB.`,
//       );
//       return;
//     }
 
//     setFiles((prev) => ({
//       ...prev,
//       [type]: file,
//     }));
//   };
 
//   const removeFile = (type) => {
//     setFiles((prev) => ({
//       ...prev,
//       [type]: null,
//     }));
//   };
 
//   const handleUploadSubmit = (e) => {
//     e.preventDefault();
 
//     if (!files.document || !files.selfie || !files.video) {
//       setUploadMessage("Please select all three required files.");
//       return;
//     }
 
//     setUploadMessage(
//       "All three files have been selected successfully. Upload processing will be connected to the backend in a later step.",
//     );
//   };
 
//   const closeUpload = () => {
//     setShowUpload(false);
//     setSelectedApplicant(null);
//     setUploadMessage("");
//   };
 
//   return (
//     <div className="app-container">
//       <aside className="sidebar">
//         <div className="brand">
//           <ShieldCheck size={30} />
//           <span>IDGuard AI</span>
//         </div>
 
//         <p className="menu-label">MAIN MENU</p>
 
//         <div className="nav-item active">
//           <LayoutDashboard size={19} />
//           Dashboard
//         </div>
 
//         <div className="nav-item">
//           <Users size={19} />
//           Applicants
//         </div>
 
//         <div className="nav-item">
//           <FileCheck size={19} />
//           Verification
//         </div>
 
//         <div className="nav-item">
//           <Settings size={19} />
//           Settings
//         </div>
 
//         <div className="sidebar-bottom">
//           <ShieldCheck size={22} />
//           <div>
//             <strong>Identity Protection</strong>
//             <p>AI-powered verification</p>
//           </div>
//         </div>
//       </aside>
 
//       <main className="main-content">
//         <header className="topbar">
//           <div className="search-box">
//             <Search size={18} />
//             <input placeholder="Search applications..." />
//           </div>
 
//           <div className="topbar-right">
//             <Bell size={20} />
//             <div className="profile">
//               <UserRound size={20} />
//               <span>Admin</span>
//             </div>
//           </div>
//         </header>
 
//         {/* FILE UPLOAD PAGE */}
 
//         {showUpload ? (
//           <section className="form-page">
//             <button className="back-button" onClick={closeUpload}>
//               <ArrowLeft size={18} />
//               Back to Dashboard
//             </button>
 
//             <div className="form-heading">
//               <h1>Document & Selfie Upload</h1>
//               <p>
//                 Upload identity verification files for the selected
//                 applicant.
//               </p>
//             </div>
 
//             <div className="upload-applicant-info">
//               <div className="upload-info-item">
//                 <span>Applicant</span>
//                 <strong>{selectedApplicant?.fullName}</strong>
//               </div>
 
//               <div className="upload-info-item">
//                 <span>Application ID</span>
//                 <strong>{selectedApplicant?.id}</strong>
//               </div>
 
//               <div className="upload-info-item">
//                 <span>Purpose</span>
//                 <strong>{selectedApplicant?.purpose}</strong>
//               </div>
//             </div>
 
//             <form className="upload-form" onSubmit={handleUploadSubmit}>
//               <div className="upload-section-title">
//                 <FileCheck size={20} />
//                 Verification Files
//               </div>
 
//               <div className="upload-grid">
//                 {/* DOCUMENT */}
 
//                 <div className="upload-card">
//                   <div className="upload-card-icon">
//                     <FileText size={28} />
//                   </div>
 
//                   <h3>Identity Document</h3>
//                   <p>
//                     Upload a sample passport, ID card or identity document.
//                   </p>
 
//                   <span className="upload-format">
//                     PDF, JPG or PNG · Max 10 MB
//                   </span>
 
//                   <label className="file-select-button">
//                     <Upload size={17} />
//                     Select Document
//                     <input
//                       type="file"
//                       accept=".pdf,.jpg,.jpeg,.png"
//                       onChange={(e) =>
//                         handleFileChange("document", e.target.files[0])
//                       }
//                     />
//                   </label>
 
//                   {files.document && (
//                     <div className="selected-file">
//                       <FileText size={18} />
//                       <span title={files.document.name}>
//                         {files.document.name}
//                       </span>
//                       <button
//                         type="button"
//                         onClick={() => removeFile("document")}
//                         aria-label="Remove document"
//                       >
//                         <Trash2 size={17} />
//                       </button>
//                     </div>
//                   )}
//                 </div>
 
//                 {/* SELFIE */}
 
//                 <div className="upload-card">
//                   <div className="upload-card-icon">
//                     <Image size={28} />
//                   </div>
 
//                   <h3>Selfie Image</h3>
//                   <p>
//                     Select a clear face image for future face comparison.
//                   </p>
 
//                   <span className="upload-format">
//                     JPG or PNG · Max 5 MB
//                   </span>
 
//                   <label className="file-select-button">
//                     <Upload size={17} />
//                     Select Selfie
//                     <input
//                       type="file"
//                       accept=".jpg,.jpeg,.png"
//                       onChange={(e) =>
//                         handleFileChange("selfie", e.target.files[0])
//                       }
//                     />
//                   </label>
 
//                   {files.selfie && (
//                     <div className="selected-file">
//                       <Image size={18} />
//                       <span title={files.selfie.name}>
//                         {files.selfie.name}
//                       </span>
//                       <button
//                         type="button"
//                         onClick={() => removeFile("selfie")}
//                         aria-label="Remove selfie"
//                       >
//                         <Trash2 size={17} />
//                       </button>
//                     </div>
//                   )}
//                 </div>
 
//                 {/* VIDEO */}
 
//                 <div className="upload-card">
//                   <div className="upload-card-icon">
//                     <Video size={28} />
//                   </div>
 
//                   <h3>Selfie Video</h3>
//                   <p>
//                     Select a short video for future liveness and deepfake
//                     analysis.
//                   </p>
 
//                   <span className="upload-format">
//                     MP4, WEBM or MOV · Max 50 MB
//                   </span>
 
//                   <label className="file-select-button">
//                     <Upload size={17} />
//                     Select Video
//                     <input
//                       type="file"
//                       accept=".mp4,.webm,.mov"
//                       onChange={(e) =>
//                         handleFileChange("video", e.target.files[0])
//                       }
//                     />
//                   </label>
 
//                   {files.video && (
//                     <div className="selected-file">
//                       <Video size={18} />
//                       <span title={files.video.name}>
//                         {files.video.name}
//                       </span>
//                       <button
//                         type="button"
//                         onClick={() => removeFile("video")}
//                         aria-label="Remove video"
//                       >
//                         <Trash2 size={17} />
//                       </button>
//                     </div>
//                   )}
//                 </div>
//               </div>
 
//               {uploadMessage && (
//                 <div
//                   className={
//                     uploadMessage.startsWith("All three")
//                       ? "upload-message success-message"
//                       : "upload-message error-message"
//                   }
//                 >
//                   {uploadMessage}
//                 </div>
//               )}
 
//               <div className="upload-note">
//                 <ShieldCheck size={20} />
//                 <p>
//                   Files are currently selected locally in your browser.
//                   This prototype does not send or persist files to a server.
//                   AI analysis and secure backend storage will be implemented
//                   later.
//                 </p>
//               </div>
 
//                  <div className="form-actions">
//                 <button
//                   type="button"
//                   className="cancel-button"
//                   onClick={closeUpload}
//                 >
//                   Cancel
//                 </button>
 
//                 <button type="submit" className="submit-button">
//                   Validate Selected Files
//                 </button>
//               </div>
//             </form>
//           </section>
//         ) : showForm ? (
//           /* NEW APPLICANT FORM */
 
//           <section className="form-page">
//             <button
//               className="back-button"
//               onClick={() => setShowForm(false)}
//             >
//               <ArrowLeft size={18} />
//               Back to Dashboard
//             </button>
 
//             <div className="form-heading">
//               <h1>New Applicant</h1>
//               <p>
//                 Enter applicant information to initiate digital
//                 identity verification.
//               </p>
//             </div>
 
//             <form className="applicant-form" onSubmit={handleSubmit}>
//               <div className="form-section-title">
//                 <UserRound size={20} />
//                 Applicant Information
//               </div>
 
//               <div className="form-grid">
//                 <div className="form-group">
//                   <label>Full Name</label>
//                   <input
//                     name="fullName"
//                     value={formData.fullName}
//                     onChange={handleChange}
//                     placeholder="Enter full name"
//                     required
//                   />
//                 </div>
 
//                 <div className="form-group">
//                   <label>Email Address</label>
//                   <input
//                     type="email"
//                     name="email"
//                     value={formData.email}
//                     onChange={handleChange}
//                     placeholder="example@email.com"
//                     required
//                   />
//                 </div>
 
//                 <div className="form-group">
//                   <label>Phone Number</label>
//                   <input
//                     type="tel"
//                     name="phone"
//                     value={formData.phone}
//                     onChange={handleChange}
//                     placeholder="Enter phone number"
//                     pattern="[0-9]{10}"
//                     maxLength={10}
//                     required
//                   />
//                 </div>
 
//                 <div className="form-group">
//                   <label>Date of Birth</label>
//                   <input
//                     type="date"
//                     name="dob"
//                     value={formData.dob}
//                     onChange={handleChange}
//                     required
//                   />
//                 </div>
 
//                 <div className="form-group full-width">
//                   <label>Verification Purpose</label>
//                   <select
//                     name="purpose"
//                     value={formData.purpose}
//                     onChange={handleChange}
//                   >
//                     <option value="Account Opening">
//                       Account Opening
//                     </option>
//                     <option value="Loan Application">
//                       Loan Application
//                     </option>
//                     <option value="Insurance Registration">
//                       Insurance Registration
//                     </option>
//                     <option value="Digital KYC">Digital KYC</option>
//                     <option value="Other">Other</option>
//                   </select>
//                 </div>
//               </div>
 
//               <div className="form-note">
//                 <ShieldCheck size={20} />
//                 <p>
//                   Applicant information will be used as input for the
//                   identity verification workflow. AI-generated
//                   assessments will require appropriate review.
//                 </p>
//               </div>
 
//               <div className="form-actions">
//                 <button
//                   type="button"
//                   className="cancel-button"
//                   onClick={() => setShowForm(false)}
//                 >
//                   Cancel
//                 </button>
 
//                 <button type="submit" className="submit-button">
//                   Create Application
//                 </button>
//               </div>
//             </form>
//           </section>
//         ) : (
//           /* DASHBOARD */
 
//           <section className="dashboard">
//             <div className="page-heading">
//               <div>
//                 <h1>Dashboard</h1>
//                 <p>
//                   Identity verification and fraud intelligence overview.
//                 </p>
//               </div>
 
//               <button
//                 className="new-application-button"
//                 onClick={() => setShowForm(true)}
//               >
//                 <Plus size={18} />
//                 New Application
//               </button>
//             </div>
 
//             <div className="stats-grid">
//               <div className="stat-card">
//                 <p>Total Applications</p>
//                 <h2>{applicants.length}</h2>
//                 <span>Created in this session</span>
//               </div>
 
//               <div className="stat-card">
//                 <p>Pending Verification</p>
//                 <h2>{applicants.length}</h2>
//                 <span>Awaiting analysis</span>
//               </div>
 
//               <div className="stat-card">
//                 <p>Approved</p>
//                 <h2>0</h2>
//                 <span>Demo data</span>
//               </div>
 
//               <div className="stat-card">
//                 <p>Flagged Cases</p>
//                 <h2>0</h2>
//                 <span>Demo data</span>
//               </div>
//             </div>
 
//             <div className="table-card">
//               <div className="table-heading">
//                 <h2>Recent Applications</h2>
 
//                 <button
//                   className="small-add-button"
//                   onClick={() => setShowForm(true)}
//                 >
//                   <Plus size={16} />
//                   Add Applicant
//                 </button>
//               </div>
 
//               {applicants.length === 0 ? (
//                 <div className="empty-state">
//                   <Users size={40} />
//                   <h3>No applications yet</h3>
//                   <p>
//                     Create your first applicant to start the
//                     IDGuard AI workflow.
//                   </p>
//                   <button
//                     className="new-application-button"
//                     onClick={() => setShowForm(true)}
//                   >
//                     <Plus size={18} />
//                     Create First Application
//                   </button>
//                 </div>
//               ) : (
//                 <div className="table-wrapper">
//                   <table>
//                     <thead>
//                       <tr>
//                         <th>Application ID</th>
//                         <th>Applicant</th>
//                         <th>Email</th>
//                         <th>Purpose</th>
//                         <th>Status</th>
//                         <th>Action</th>
//                       </tr>
//                     </thead>
 
//                     <tbody>
//                       {applicants.map((applicant) => (
//                         <tr key={applicant.id}>
//                           <td>{applicant.id}</td>
//                           <td>{applicant.fullName}</td>
//                           <td>{applicant.email}</td>
//                           <td>{applicant.purpose}</td>
//                           <td>
//                             <span className="status-badge">
//                               {applicant.status}
//                             </span>
//                           </td>
//                           <td>
//                             <button
//                               className="upload-action-button"
//                               onClick={() => openUploadPage(applicant)}
//                             >
//                               <Upload size={15} />
//                               Upload Files
//                             </button>
//                           </td>
//                         </tr>
//                       ))}
//                     </tbody>
//                   </table>
//                 </div>
//               )}
//             </div>
//           </section>
//         )}
//       </main>
//     </div>
//   );
// }

// export default App;



import { useState } from "react";
import {
  ShieldCheck,
  LayoutDashboard,
  Users,
  FileCheck,
  Settings,
  Bell,
  Search,
  Plus,
  ArrowLeft,
  UserRound,
  Upload,
  FileText,
  Image as ImageIcon,
  Video,
  Trash2,
  Activity,
  AlertTriangle,
  CheckCircle2,
  Clock3,
  Fingerprint,
  ChevronRight,
  ShieldAlert,
  Eye,
} from "lucide-react";
import "./App.css";
 
const menuItems = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "applicants", label: "Applicants", icon: Users },
  { id: "verification", label: "Verification", icon: FileCheck },
];
 
const weeklyData = [
  { day: "Mon", value: 45 },
  { day: "Tue", value: 65 },
  { day: "Wed", value: 55 },
  { day: "Thu", value: 80 },
  { day: "Fri", value: 60 },
  { day: "Sat", value: 90 },
  { day: "Sun", value: 70 },
];
 
function App() {
  const [activePage, setActivePage] = useState("dashboard");
  const [showForm, setShowForm] = useState(false);
  const [showUpload, setShowUpload] = useState(false);
  const [selectedApplicant, setSelectedApplicant] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
 
  const [applicants, setApplicants] = useState([]);
 
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    dob: "",
    purpose: "Account Opening",
  });
 
  const [files, setFiles] = useState({
    document: null,
    selfie: null,
    video: null,
  });
 
  const [uploadMessage, setUploadMessage] = useState("");
  const [uploadSuccess, setUploadSuccess] = useState(false);
 
  const totalApplications = applicants.length;
  const pendingApplications = applicants.filter(
    (a) => a.status === "Pending Verification",
  ).length;
  const completedApplications = applicants.filter(
    (a) => a.status === "Files Selected",
  ).length;
 
  const filteredApplicants = applicants.filter((applicant) => {
    const query = searchQuery.toLowerCase();
 
    return (
      applicant.fullName.toLowerCase().includes(query) ||
      applicant.email.toLowerCase().includes(query) ||
      applicant.id.toLowerCase().includes(query)
    );
  });
 
  const navigate = (page) => {
    setActivePage(page);
    setShowForm(false);
    setShowUpload(false);
  };
 
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };
 
  const handleSubmit = (e) => {
    e.preventDefault();
 
    const newApplicant = {
      ...formData,
      id: "IDG-" + Date.now().toString().slice(-6),
      status: "Pending Verification",
      createdAt: new Date().toLocaleDateString(),
    };
 
    setApplicants((prev) => [newApplicant, ...prev]);
 
    setFormData({
      fullName: "",
      email: "",
      phone: "",
      dob: "",
      purpose: "Account Opening",
    });
 
    setShowForm(false);
    setActivePage("applicants");
  };
 
  const openUploadPage = (applicant) => {
    setSelectedApplicant(applicant);
    setFiles({
      document: null,
      selfie: null,
      video: null,
    });
    setUploadMessage("");
    setUploadSuccess(false);
    setShowForm(false);
    setShowUpload(true);
  };
 
  const handleFileChange = (type, file) => {
    setUploadMessage("");
    setUploadSuccess(false);
 
    if (!file) return;
 
    const sizeLimits = {
      document: 10,
      selfie: 5,
      video: 50,
    };
 
    const allowedTypes = {
      document: ["image/jpeg", "image/png", "application/pdf"],
      selfie: ["image/jpeg", "image/png"],
      video: ["video/mp4", "video/webm", "video/quicktime"],
    };
 
    if (!allowedTypes[type].includes(file.type)) {
      setUploadMessage("Unsupported file format. Select an allowed file.");
      return;
    }
 
    if (file.size > sizeLimits[type] * 1024 * 1024) {
      setUploadMessage(
        `File exceeds the maximum size of ${sizeLimits[type]} MB.`,
      );
      return;
    }
 
    setFiles((prev) => ({
      ...prev,
      [type]: file,
    }));
  };
 
  const removeFile = (type) => {
    setFiles((prev) => ({
      ...prev,
      [type]: null,
    }));
 
    setUploadMessage("");
    setUploadSuccess(false);
  };
 
  const handleUploadSubmit = (e) => {
    e.preventDefault();
 
    if (!files.document || !files.selfie || !files.video) {
      setUploadMessage("Please select all three required files.");
      setUploadSuccess(false);
      return;
    }
 
    setUploadMessage(
      "All three files have been selected and passed basic frontend validation.",
    );
    setUploadSuccess(true);
 
    setApplicants((prev) =>
      prev.map((applicant) =>
        applicant.id === selectedApplicant?.id
          ? { ...applicant, status: "Files Selected" }
          : applicant,
      ),
    );
  };
 
  const closeUpload = () => {
    setShowUpload(false);
    setSelectedApplicant(null);
    setUploadMessage("");
    setUploadSuccess(false);
    setActivePage("applicants");
  };
 
  const closeForm = () => {
    setShowForm(false);
    setActivePage("applicants");
  };
 
  const renderUploadPage = () => (
    <section className="content-page">
      <button className="back-button" onClick={closeUpload}>
        <ArrowLeft size={18} />
        Back to Applicants
      </button>
 
      <div className="page-heading">
        <div>
          <h1>Document & Selfie Upload</h1>
          <p>Collect the verification materials for this application.</p>
        </div>
      </div>
 
      <div className="applicant-details-banner">
        <div className="applicant-details-item">
          <span>Applicant Name</span>
          <strong>{selectedApplicant?.fullName}</strong>
        </div>
 
        <div className="applicant-details-item">
          <span>Application ID</span>
          <strong>{selectedApplicant?.id}</strong>
        </div>
 
        <div className="applicant-details-item">
          <span>Verification Purpose</span>
          <strong>{selectedApplicant?.purpose}</strong>
        </div>
      </div>
 
      <form className="upload-form" onSubmit={handleUploadSubmit}>
        <div className="section-heading">
          <div className="section-icon">
            <Fingerprint size={20} />
          </div>
          <div>
            <h2>Verification Materials</h2>
            <p>Choose the files required for identity analysis.</p>
          </div>
        </div>
 
        <div className="upload-grid">
          <UploadCard
            title="Identity Document"
            description="Select a sample passport, ID card or identity document."
            format="PDF, JPG or PNG"
            limit="Maximum 10 MB"
            icon={<FileText size={28} />}
            file={files.document}
            onChange={(file) => handleFileChange("document", file)}
            onRemove={() => removeFile("document")}
            accept=".pdf,.jpg,.jpeg,.png"
          />
 
          <UploadCard
            title="Selfie Image"
            description="Choose a clear face image for future face comparison."
            format="JPG or PNG"
            limit="Maximum 5 MB"
            icon={<ImageIcon size={28} />}
            file={files.selfie}
            onChange={(file) => handleFileChange("selfie", file)}
            onRemove={() => removeFile("selfie")}
            accept=".jpg,.jpeg,.png"
          />
 
          <UploadCard
            title="Selfie Video"
            description="Select a short video for future liveness and deepfake analysis."
            format="MP4, WEBM or MOV"
            limit="Maximum 50 MB"
            icon={<Video size={28} />}
            file={files.video}
            onChange={(file) => handleFileChange("video", file)}
            onRemove={() => removeFile("video")}
            accept=".mp4,.webm,.mov"
          />
        </div>
 
        <div className="upload-progress-overview">
          <div className="upload-progress-header">
            <span>Files selected</span>
            <strong>
              {Object.values(files).filter(Boolean).length} / 3
            </strong>
          </div>
 
          <div className="upload-progress-track">
            <div
              className="upload-progress-fill"
              style={{
                width: `${(Object.values(files).filter(Boolean).length / 3) * 100}%`,
              }}
            />
          </div>
        </div>
 
        {uploadMessage && (
          <div
            className={`upload-message ${
              uploadSuccess ? "success-message" : "error-message"
            }`}
          >
            {uploadSuccess ? (
              <CheckCircle2 size={20} />
            ) : (
              <AlertTriangle size={20} />
            )}
            <p>{uploadMessage}</p>
          </div>
        )}
 
        <div className="info-banner">
          <ShieldCheck size={20} />
          <p>
            This prototype validates file types and sizes locally. Files are
            not sent to a backend server. Secure storage and AI analysis
            will be integrated later.
          </p>
        </div>
 
        <div className="form-actions">
          <button type="button" className="secondary-button" onClick={closeUpload}>
            Cancel
          </button>
 
          <button type="submit" className="primary-button">
            <ShieldCheck size={17} />
            Validate Files
          </button>
        </div>
      </form>
    </section>
  );
 
  const renderApplicantForm = () => (
    <section className="content-page">
      <button className="back-button" onClick={closeForm}>
        <ArrowLeft size={18} />
        Back to Applicants
      </button>
 
      <div className="page-heading">
        <div>
          <h1>New Applicant</h1>
          <p>Create a digital identity verification application.</p>
        </div>
      </div>
 
      <form className="applicant-form" onSubmit={handleSubmit}>
        <div className="section-heading">
          <div className="section-icon">
            <UserRound size={20} />
          </div>
          <div>
            <h2>Applicant Information</h2>
            <p>Enter the applicant's basic information.</p>
          </div>
        </div>
 
        <div className="form-grid">
          <div className="form-group">
            <label>Full Name</label>
            <input
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              placeholder="Enter full name"
              required
            />
          </div>
 
          <div className="form-group">
            <label>Email Address</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="example@email.com"
              required
            />
          </div>
 
          <div className="form-group">
            <label>Phone Number</label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="Enter 10-digit phone number"
              pattern="[0-9]{10}"
              maxLength={10}
              required
            />
          </div>
 
          <div className="form-group">
            <label>Date of Birth</label>
            <input
              type="date"
              name="dob"
        
        