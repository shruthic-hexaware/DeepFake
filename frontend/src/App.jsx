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
  ClipboardCheck,
Gauge,
ScanFace,
CircleAlert,
CircleCheck,
RefreshCw,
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
  const [showResults, setShowResults] = useState(false);
const [reviewDecision, setReviewDecision] = useState("");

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

  const openResultsPage = (applicant) => {
    setSelectedApplicant(applicant);
    setReviewDecision("");
    setShowResults(true);
    setShowUpload(false);
    setShowForm(false);
  };
  
  const closeResultsPage = () => {
    setShowResults(false);
    setSelectedApplicant(null);
    setReviewDecision("");
    setActivePage("applicants");
  };
  
  const handleReviewDecision = (decision) => {
    setReviewDecision(decision);
  };
  
  const renderResultsPage = () => {
    const simulatedScore = 42;
  
    const riskLevel =
      simulatedScore >= 70
        ? "High"
        : simulatedScore >= 40
          ? "Medium"
          : "Low";
  
    return (
      <section className="content-page results-page">
        <button className="back-button" onClick={closeResultsPage}>
          <ArrowLeft size={18} />
          Back to Applicants
        </button>
  
        <div className="page-heading">
          <div>
            <h1>Verification Results</h1>
            <p>
              Simulated verification analysis for the selected applicant.
            </p>
          </div>
          <span className="analytics-badge">Simulation</span>
        </div>
  
        <div className="applicant-details-banner">
          <div className="applicant-details-item">
            <span>Applicant</span>
            <strong>{selectedApplicant?.fullName}</strong>
          </div>
  
          <div className="applicant-details-item">
            <span>Application ID</span>
            <strong>{selectedApplicant?.id}</strong>
          </div>
  
          <div className="applicant-details-item">
            <span>Verification Status</span>
            <strong>Simulated Assessment</strong>
          </div>
        </div>
  
        <div className="result-score-grid">
          <div className="result-score-card">
            <div className="result-card-header">
              <div>
                <h2>Risk Score</h2>
                <p>Illustrative score, not an AI prediction.</p>
              </div>
              <div className="result-header-icon">
                <Gauge size={22} />
              </div>
            </div>
  
            <div className="score-visual">
              <div className="score-circle">
                <div className="score-circle-inner">
                  <strong>{simulatedScore}</strong>
                  <span>out of 100</span>
                </div>
              </div>
            </div>
  
            <div className={`risk-label risk-${riskLevel.toLowerCase()}`}>
              {riskLevel} Risk — Simulation
            </div>
  
            <div className="score-scale">
              <span>0</span>
              <div className="score-scale-track">
                <div
                  className="score-scale-marker"
                  style={{ left: `${simulatedScore}%` }}
                />
              </div>
              <span>100</span>
            </div>
          </div>
  
          <div className="result-score-card">
            <div className="result-card-header">
              <div>
                <h2>Assessment Summary</h2>
                <p>Prototype assessment overview.</p>
              </div>
              <div className="result-header-icon">
                <ClipboardCheck size={22} />
              </div>
            </div>
  
            <div className="summary-result-list">
              <div className="summary-result-item">
                <span>Assessment Mode</span>
                <strong>Simulated</strong>
              </div>
  
              <div className="summary-result-item">
                <span>Score</span>
                <strong>42 / 100</strong>
              </div>
  
              <div className="summary-result-item">
                <span>Risk Band</span>
                <strong>Medium</strong>
              </div>
  
              <div className="summary-result-item">
                <span>Final Decision</span>
                <strong>Human Review Required</strong>
              </div>
            </div>
          </div>
        </div>
  
        <div className="result-section-card">
          <div className="result-section-heading">
            <div>
              <h2>Verification Checks</h2>
              <p>
                Individual evidence checks that will be connected to AI services.
              </p>
            </div>
          </div>
  
          <div className="verification-check-grid">
            <VerificationCheck
              icon={<FileCheck size={21} />}
              title="Document Analysis"
              status="Not Analyzed"
              description="Document authenticity, OCR and consistency checks."
              type="neutral"
            />
  
            <VerificationCheck
              icon={<ScanFace size={21} />}
              title="Face Similarity"
              status="Not Analyzed"
              description="Comparison between the document face and selfie."
              type="neutral"
            />
  
            <VerificationCheck
              icon={<Activity size={21} />}
              title="Liveness Analysis"
              status="Not Analyzed"
              description="Video-based liveness and presentation attack assessment."
              type="neutral"
            />
  
            <VerificationCheck
              icon={<ShieldAlert size={21} />}
              title="Device & Network"
              status="Not Analyzed"
              description="Device, IP and application velocity signals."
              type="neutral"
            />
          </div>
        </div>
  
        <div className="result-section-card">
          <div className="result-section-heading">
            <div>
              <h2>Risk Explanation</h2>
              <p>Illustrative explanation for the simulated assessment.</p>
            </div>
          </div>
  
          <div className="explanation-banner">
            <CircleAlert size={21} />
            <div>
              <strong>Assessment is simulated</strong>
              <p>
                The displayed score is a demonstration value. No document
                authenticity, face similarity, liveness or device analysis
                has been performed. The score must not be used to approve
                or reject an applicant.
              </p>
            </div>
          </div>
  
          <div className="risk-factor-list">
            <div className="risk-factor">
              <div className="risk-factor-icon">
                <FileText size={18} />
              </div>
              <div>
                <strong>Document authenticity</strong>
                <p>Waiting for integration with the document analysis service.</p>
              </div>
              <span className="factor-status">Pending</span>
            </div>
  
            <div className="risk-factor">
              <div className="risk-factor-icon">
                <ScanFace size={18} />
              </div>
              <div>
                <strong>Face comparison</strong>
                <p>Waiting for integration with the face matching service.</p>
              </div>
              <span className="factor-status">Pending</span>
            </div>
  
            <div className="risk-factor">
              <div className="risk-factor-icon">
                <Activity size={18} />
              </div>
              <div>
                <strong>Video integrity</strong>
                <p>Waiting for integration with the liveness and deepfake service.</p>
              </div>
              <span className="factor-status">Pending</span>
            </div>
  
            <div className="risk-factor">
              <div className="risk-factor-icon">
                <ShieldAlert size={18} />
              </div>
              <div>
                <strong>Device and network signals</strong>
                <p>Waiting for integration with the device intelligence service.</p>
              </div>
              <span className="factor-status">Pending</span>
            </div>
          </div>
        </div>
  
        <div className="result-section-card reviewer-card">
          <div className="result-section-heading">
            <div>
              <h2>Reviewer Decision</h2>
              <p>
                Demo decision controls. No actual approval or rejection
                workflow is implemented yet.
              </p>
            </div>
          </div>
  
          <div className="reviewer-warning">
            <AlertTriangle size={19} />
            <p>
              The evidence checks are not yet connected. These actions are
              demonstrational only and must not be treated as real identity
              verification decisions.
            </p>
          </div>
  
          <div className="reviewer-actions">
            <button
              className="review-action approve-action"
              onClick={() => handleReviewDecision("Approved - Demo")}
            >
              <CircleCheck size={18} />
              Approve (Demo)
            </button>
  
            <button
              className="review-action reverify-action"
              onClick={() => handleReviewDecision("Reverification - Demo")}
            >
              <RefreshCw size={18} />
              Request Reverification
            </button>
  
            <button
              className="review-action reject-action"
              onClick={() => handleReviewDecision("Rejected - Demo")}
            >
              <CircleAlert size={18} />
              Reject (Demo)
            </button>
          </div>
  
          {reviewDecision && (
            <div className="decision-confirmation">
              <CheckCircle2 size={20} />
              <div>
                <strong>Demo action selected</strong>
                <p>{reviewDecision}</p>
                <small>
                  No actual applicant status, database or workflow has been changed.
                </small>
              </div>
            </div>
          )}
        </div>
      </section>
    );
  };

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
              value={formData.dob}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group full-width">
            <label>Verification Purpose</label>
            <select
              name="purpose"
              value={formData.purpose}
              onChange={handleChange}
            >
              <option value="Account Opening">Account Opening</option>
              <option value="Loan Application">Loan Application</option>
              <option value="Insurance Registration">
                Insurance Registration
              </option>
              <option value="Digital KYC">Digital KYC</option>
              <option value="Other">Other</option>
            </select>
          </div>
        </div>

        <div className="info-banner">
          <ShieldCheck size={20} />
          <p>
            Applicant information will be used for the verification workflow.
            AI assessments will require appropriate review.
          </p>
        </div>

        <div className="form-actions">
          <button
            type="button"
            className="secondary-button"
            onClick={closeForm}
          >
            Cancel
          </button>

          <button type="submit" className="primary-button">
            <Plus size={18} />
            Create Application
          </button>
        </div>
      </form>
    </section>
  );

  const renderApplicantsPage = () => (
    <section className="content-page">
      <div className="page-heading">
        <div>
          <h1>Applicants</h1>
          <p>Manage applicant records and verification materials.</p>
        </div>

        <button className="primary-button" onClick={() => setShowForm(true)}>
          <Plus size={18} />
          New Application
        </button>
      </div>

      <div className="table-card">
        <div className="table-toolbar">
          <div>
            <h2>All Applicants</h2>
            <p>Applications created in this browser session.</p>
          </div>
          <span className="count-pill">{applicants.length} records</span>
        </div>

        {applicants.length === 0 ? (
          <EmptyState
            icon={<Users size={40} />}
            title="No applicants found"
            description="Create your first applicant to begin the verification workflow."
            action={
              <button
                className="primary-button"
                onClick={() => setShowForm(true)}
              >
                <Plus size={18} />
                Create Applicant
              </button>
            }
          />
        ) : (
          <ApplicantTable
  applicants={filteredApplicants}
  onUpload={openUploadPage}
  onViewResults={openResultsPage}
/>
        )}
      </div>
    </section>
  );

  const renderVerificationPage = () => (
    <section className="content-page">
      <div className="page-heading">
        <div>
          <h1>Verification Center</h1>
          <p>Track the verification preparation status of applications.</p>
        </div>
      </div>

      <div className="verification-summary-grid">
        <SummaryCard
          icon={<Clock3 size={20} />}
          title="Awaiting Materials"
          value={pendingApplications}
          color="blue"
        />
        <SummaryCard
          icon={<FileCheck size={20} />}
          title="Materials Selected"
          value={completedApplications}
          color="green"
        />
        <SummaryCard
          icon={<Activity size={20} />}
          title="Total Applications"
          value={totalApplications}
          color="purple"
        />
      </div>

      <div className="table-card">
        <div className="table-toolbar">
          <div>
            <h2>Verification Queue</h2>
            <p>Upload materials to prepare cases for future AI analysis.</p>
          </div>
        </div>

        {applicants.length === 0 ? (
          <EmptyState
            icon={<FileCheck size={40} />}
            title="Verification queue is empty"
            description="Applications will appear here after creation."
            action={
              <button
                className="primary-button"
                onClick={() => setShowForm(true)}
              >
                <Plus size={18} />
                Create Application
              </button>
            }
          />
        ) : (
          <ApplicantTable
            applicants={filteredApplicants}
            onUpload={openUploadPage}
          />
        )}
      </div>
    </section>
  );

  const renderDashboard = () => (
    <section className="dashboard-content">
      <div className="page-heading">
        <div>
          <h1>Dashboard</h1>
          <p>Identity verification and fraud intelligence overview.</p>
        </div>

        <button className="primary-button" onClick={() => setShowForm(true)}>
          <Plus size={18} />
          New Application
        </button>
      </div>

      <div className="stats-grid">
        <StatCard
          title="Total Applications"
          value={totalApplications}
          change="Created in this session"
          icon={<Users size={21} />}
          color="blue"
        />

        <StatCard
          title="Pending Verification"
          value={pendingApplications}
          change="Awaiting materials"
          icon={<Clock3 size={21} />}
          color="orange"
        />

        <StatCard
          title="Files Selected"
          value={completedApplications}
          change="Ready for future analysis"
          icon={<FileCheck size={21} />}
          color="green"
        />

        <StatCard
          title="Flagged Cases"
          value="0"
          change="AI analysis not connected"
          icon={<ShieldAlert size={21} />}
          color="red"
        />
      </div>

      <div className="analytics-grid">
        <div className="analytics-card activity-card">
          <div className="analytics-header">
            <div>
              <h2>Application Activity</h2>
              <p>Illustrative weekly activity overview</p>
            </div>
            <span className="analytics-badge">Demo</span>
          </div>

          <div className="chart-container">
            <div className="chart-y-labels">
              <span>100</span>
              <span>75</span>
              <span>50</span>
              <span>25</span>
              <span>0</span>
            </div>

            <div className="chart-main">
              <div className="chart-grid-lines">
                <span />
                <span />
                <span />
                <span />
                <span />
              </div>

              <div className="bar-chart">
                {weeklyData.map((item) => (
                  <div className="bar-column" key={item.day}>
                    <div className="bar-track">
                      <div
                        className="chart-bar"
                        style={{ height: `${item.value}%` }}
                      />
                    </div>
                    <span className="bar-label">{item.day}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="analytics-card risk-card">
          <div className="analytics-header">
            <div>
              <h2>Risk Distribution</h2>
              <p>Illustrative data only</p>
            </div>
            <span className="analytics-badge">Demo</span>
          </div>

          <div className="risk-chart-content">
            <div className="donut-chart">
              <div className="donut-inner">
                <strong>100%</strong>
                <span>Demo</span>
              </div>
            </div>

            <div className="risk-legend">
              <div>
                <span className="legend-dot low-dot" />
                <span>Low Risk</span>
                <strong>60%</strong>
              </div>
              <div>
                <span className="legend-dot medium-dot" />
                <span>Medium Risk</span>
                <strong>25%</strong>
              </div>
              <div>
                <span className="legend-dot high-dot" />
                <span>High Risk</span>
                <strong>15%</strong>
              </div>
            </div>
          </div>

          <div className="risk-note">
            <AlertTriangle size={15} />
            <span>Illustrative distribution, not calculated from applicants.</span>
          </div>
        </div>
      </div>

      <div className="table-card">
        <div className="table-toolbar">
          <div>
            <h2>Recent Applications</h2>
            <p>Latest applicant records.</p>
          </div>

          <button
            className="text-button"
            onClick={() => navigate("applicants")}
          >
            View All <ChevronRight size={16} />
          </button>
        </div>

        {applicants.length === 0 ? (
          <EmptyState
            icon={<Users size={40} />}
            title="No applications yet"
            description="Create your first applicant to start the IDGuard AI workflow."
            action={
              <button
                className="primary-button"
                onClick={() => setShowForm(true)}
              >
                <Plus size={18} />
                Create First Application
              </button>
            }
          />
        ) : (
          <ApplicantTable
          applicants={filteredApplicants.slice(0, 5)}
          onUpload={openUploadPage}
          onViewResults={openResultsPage}
        />
        )}
      </div>

      <div className="quick-actions">
        <div className="quick-action-heading">
          <h2>Security Intelligence</h2>
          <p>Explore the components of the IDGuard AI verification workflow.</p>
        </div>

        <div className="quick-action-grid">
          <QuickAction
            icon={<Fingerprint size={22} />}
            title="Face Verification"
            description="Future face similarity analysis."
          />

          <QuickAction
            icon={<Activity size={22} />}
            title="Liveness Analysis"
            description="Future video and liveness checks."
          />

          <QuickAction
            icon={<ShieldAlert size={22} />}
            title="Risk Assessment"
            description="Future explainable risk engine."
          />
        </div>
      </div>
    </section>
  );

  return (
    <div className="app-container">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">
            <ShieldCheck size={26} />
          </div>
          <span>IDGuard <strong>AI</strong></span>
        </div>

        <div className="sidebar-section-label">WORKSPACE</div>

        <nav className="sidebar-navigation">
          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.id}
                className={`nav-item ${
                  activePage === item.id && !showForm && !showUpload
                    ? "active"
                    : ""
                }`}
                onClick={() => navigate(item.id)}
              >
                <Icon size={19} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="sidebar-section-label tools-label">TOOLS</div>

        <button
          className={`nav-item ${
            activePage === "settings" ? "active" : ""
          }`}
          onClick={() => navigate("settings")}
        >
          <Settings size={19} />
          <span>Settings</span>
        </button>

        <div className="sidebar-security-card">
          <div className="security-card-icon">
            <ShieldCheck size={22} />
          </div>
          <strong>Identity Protection</strong>
          <p>AI-powered verification workspace</p>
          <div className="security-card-status">
            <span className="status-dot" />
            Prototype active
          </div>
        </div>

        <div className="sidebar-footer">
          <div className="sidebar-avatar">AD</div>
          <div className="sidebar-user">
            <strong>Admin User</strong>
            <span>Administrator</span>
          </div>
          <Settings size={17} className="sidebar-footer-settings" />
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div className="topbar-search">
            <Search size={18} />
            <input
              placeholder="Search applications..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div className="topbar-actions">
            <div className="topbar-environment">
              <span className="status-dot" />
              Demo Environment
            </div>

            <button className="notification-button" aria-label="Notifications">
              <Bell size={20} />
              <span className="notification-dot" />
            </button>

            <div className="topbar-profile">
              <div className="topbar-avatar">AD</div>
              <div className="topbar-user-info">
                <strong>Admin User</strong>
                <span>Administrator</span>
              </div>
            </div>
          </div>
        </header>

        {showResults
  ? renderResultsPage()
  : showUpload
    ? renderUploadPage()
    : showForm
      ? renderApplicantForm()
      : activePage === "dashboard"
        ? renderDashboard()
        : activePage === "applicants"
          ? renderApplicantsPage()
          : activePage === "verification"
            ? renderVerificationPage()
            : (
              <section className="content-page">
                <div className="page-heading">
                  <div>
                    <h1>Settings</h1>
                    <p>Prototype workspace configuration.</p>
                  </div>
                </div>
                <div className="table-card settings-placeholder">
                  <ShieldCheck size={38} />
                  <h2>IDGuard AI Workspace</h2>
                  <p>
                    Authentication, roles, configuration and security
                    settings will be added in later implementation phases.
                  </p>
                </div>
              </section>
            )}
      </main>
    </div>
  );
}

function UploadCard({
  title,
  description,
  format,
  limit,
  icon,
  file,
  onChange,
  onRemove,
  accept,
}) {
  return (
    <div className={`upload-card ${file ? "file-selected-card" : ""}`}>
      <div className="upload-card-icon">{icon}</div>

      <h3>{title}</h3>
      <p className="upload-card-description">{description}</p>

      <div className="upload-requirements">
        <span>{format}</span>
        <span>{limit}</span>
      </div>

      <label className="file-select-button">
        <Upload size={17} />
        {file ? "Replace File" : "Choose File"}
        <input
          type="file"
          accept={accept}
          onChange={(e) => {
            onChange(e.target.files?.[0]);
            e.target.value = "";
          }}
        />
      </label>

      {file && (
        <div className="selected-file">
          <div className="selected-file-icon">
            <FileCheck size={17} />
          </div>
          <div className="selected-file-info">
            <span title={file.name}>{file.name}</span>
            <small>{(file.size / (1024 * 1024)).toFixed(2)} MB</small>
          </div>
          <button
            type="button"
            onClick={onRemove}
            aria-label={`Remove ${title}`}
            className="remove-file-button"
          >
            <Trash2 size={17} />
          </button>
        </div>
      )}
    </div>
  );
}

function StatCard({ title, value, change, icon, color }) {
  return (
    <div className="stat-card">
      <div className="stat-card-top">
        <span className="stat-card-title">{title}</span>
        <div className={`stat-icon ${color}`}>{icon}</div>
      </div>
      <h2>{value}</h2>
      <div className="stat-card-bottom">
        <span className="stat-card-description">{change}</span>
      </div>
    </div>
  );
}

function SummaryCard({ icon, title, value, color }) {
  return (
    <div className="summary-card">
      <div className={`summary-card-icon ${color}`}>{icon}</div>
      <div>
        <span>{title}</span>
        <strong>{value}</strong>
      </div>
    </div>
  );
}

function QuickAction({ icon, title, description }) {
  return (
    <div className="quick-action-card">
      <div className="quick-action-icon">{icon}</div>
      <div>
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
      <Eye size={18} className="quick-action-eye" />
    </div>
  );
}

function EmptyState({ icon, title, description, action }) {
  return (
    <div className="empty-state">
      <div className="empty-state-icon">{icon}</div>
      <h3>{title}</h3>
      <p>{description}</p>
      {action}
    </div>
  );
}

function ApplicantTable({ applicants, onUpload, onViewResults }) {
  if (applicants.length === 0) {
    return (
      <EmptyState
        icon={<Search size={40} />}
        title="No matching applicants"
        description="Try a different search query."
      />
    );
  }

  return (
    <div className="table-wrapper">
      <table className="applicant-table">
        <thead>
          <tr>
            <th>Applicant</th>
            <th>Application ID</th>
            <th>Purpose</th>
            <th>Created</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {applicants.map((applicant) => (
            <tr key={applicant.id}>
              <td>
                <div className="applicant-table-person">
                  <div className="applicant-table-avatar">
                    {applicant.fullName
                      .split(" ")
                      .slice(0, 2)
                      .map((word) => word[0])
                      .join("")
                      .toUpperCase()}
                  </div>
                  <div className="applicant-table-person-info">
                    <strong>{applicant.fullName}</strong>
                    <span>{applicant.email}</span>
                  </div>
                </div>
              </td>

              <td className="application-id">{applicant.id}</td>

              <td>{applicant.purpose}</td>

              <td>{applicant.createdAt || "—"}</td>

              <td>
                <span
                  className={`status-badge ${
                    applicant.status === "Files Selected"
                      ? "status-complete"
                      : "status-pending"
                  }`}
                >
                  <span className="status-badge-dot" />
                  {applicant.status}
                </span>
              </td>

              <td>
                {/* <button
                  className="upload-action-button"
                  onClick={() => onUpload(applicant)}
                >
                  <Upload size={15} />
                  Upload
                </button> */}

<div className="table-actions">
  <button
    className="upload-action-button"
    onClick={() => onUpload(applicant)}
  >
    <Upload size={15} />
    Upload
  </button>

  {applicant.status === "Files Selected" && (
    <button
      className="results-action-button"
      onClick={() => onViewResults(applicant)}
    >
      <ClipboardCheck size={15} />
      Results
    </button>
  )}
</div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function VerificationCheck({ icon, title, status, description, type }) {
  return (
    <div className="verification-check-card">
      <div className={`verification-check-icon ${type}`}>
        {icon}
      </div>

      <div className="verification-check-content">
        <h3>{title}</h3>
        <p>{description}</p>
        <span className={`check-status ${type}`}>
          {status}
        </span>
      </div>
    </div>
  );
}

export default App;