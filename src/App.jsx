import { useMemo, useState } from "react";

const baseOrder = {
  id: "OD-1591",
  material: "AL3C-AD01",
  totalQuantity: 14,
  salesOrganisation: "ZMFG - ALPL MFG. SALE ORG.",
  salesDocumentType: "ZTSR - Service Sale W Mater",
  plant: "2800 - Mumbai Branch",
  deliveryDate: "12th, Feb 2026",
  status: "In Process",
  salesDistrict: "TI1001 - Loknath_Mukherjee",
  distributionChannel: "11 - Aluwall_Dealer",
  division: "11 - ALUWALL",
  incoterm: "Delivered Duty Paid",
  paymentTerm: "20% Advance and rest before dispatch",
};

const baseCustomer = {
  reference: "OD-1591",
  orderCreatedDate: "31th, Jan 2026",
  requestedDeliveryDate: "12th, Feb 2026",
  soldTo: "Adhityaa Enterprises",
  shipTo: "--",
  billingAddress: "Adhityaa Enterprises, 400079.",
  shippingAddress: "India, North-East, Tripura, Dhalai, Dhalai, Andheri, 400612.",
  remarks: "--",
};

const baseTimeline = [
  { id: "PO-1120", title: "Production Order Created", date: "31th, Jan 2026", time: "11:10 am", state: "In progress" },
  { id: "SO-1754", title: "Sales Order Created", date: "31th, Jan 2026", time: "11:00 am", state: "In progress" },
  { id: "STO-1250", title: "Stock Transfer Order Created", date: "31th, Jan 2026", time: "10:40 am", state: "In progress" },
];

const baseItems = [
  {
    id: "1",
    material: "AL33R-TR75-2440mmx1220mm",
    requested: 10,
    scheduled: 10,
    confirmed: 0,
    extra: 0,
    uom: "Pieces",
    timestamp: "31th, Jan 2026 10:20 am",
    status: "Pending",
  },
  {
    id: "2",
    material: "IH-Paint-SDP_AD52_Test",
    requested: 4,
    scheduled: 4,
    confirmed: 0,
    extra: 0,
    uom: "Liter",
    timestamp: "31th, Jan 2026 11:00 am",
    status: "Pending",
  },
];

const actionMessages = {
  Refresh: "Order data refreshed from the latest snapshot.",
  "Generate Invoice": "Invoice generation has been queued for this order.",
  "Download PDF": "Order PDF prepared for download.",
  "Notify Customer": "Customer notification has been scheduled.",
};

const tabs = ["Detail", "Offers & Coupon", "Module", "Stock Reservation", "Documents", "Info", "Comment", "Timeline"];
const orderStatuses = ["In Process", "Pending", "Approved", "On Hold", "Completed"];
const orderActions = ["Refresh", "Generate Invoice", "Download PDF", "Notify Customer"];

const sideApps = [
  { id: "layers", icon: "⬢", label: "Stack" },
  { id: "folders", icon: "🗂", label: "Folders" },
  { id: "orders", icon: "🧾", label: "Orders" },
  { id: "systems", icon: "🖥", label: "Systems" },
  { id: "cart", icon: "🧺", label: "Cart" },
  { id: "company", icon: "🏬", label: "Company" },
  { id: "warehouse", icon: "🧱", label: "Warehouse" },
  { id: "pricing", icon: "🏷", label: "Pricing" },
];

function FieldGrid({ fields, columns = 4 }) {
  return (
    <div className="field-grid" style={{ "--columns": columns }}>
      {fields.map(({ label, value }) => (
        <div className="field-card" key={label}>
          <div className="field-label">{label}</div>
          <div className="field-value">{value}</div>
        </div>
      ))}
    </div>
  );
}

function Section({ title, icon, children, actions }) {
  return (
    <section className="section-card">
      <div className="section-header">
        <h2>{title}</h2>
        <div className="section-header-actions">
          {actions}
          <div className="section-icon" aria-hidden="true">
            {icon}
          </div>
        </div>
      </div>
      <div className="section-body">{children}</div>
    </section>
  );
}

function TabContent({
  activeTab,
  order,
  customer,
  filteredItems,
  searchValue,
  onSearchChange,
  comments,
  commentDraft,
  onCommentDraftChange,
  onAddComment,
  timeline,
  documentCount,
}) {
  if (activeTab === "Detail") {
    return (
      <>
        <Section title="Order Detail" icon="📄">
          <FieldGrid
            fields={[
              { label: "Plant", value: order.plant },
              { label: "Sales District", value: order.salesDistrict },
              { label: "Distribution Channel", value: order.distributionChannel },
              { label: "Sales Document Type", value: order.salesDocumentType },
              { label: "Sales Organisation", value: order.salesOrganisation },
              { label: "Division", value: order.division },
              { label: "Incoterm", value: order.incoterm },
              { label: "Payment Term", value: order.paymentTerm },
            ]}
          />
        </Section>

        <Section
          title="Order Breakdown"
          icon="📦"
          actions={
            <label className="inline-search">
              <span>Search material</span>
              <input
                type="text"
                value={searchValue}
                onChange={(event) => onSearchChange(event.target.value)}
                placeholder="Filter line items"
              />
            </label>
          }
        >
          <div className="table-card">
            <div className="table-row table-head">
              <div className="col material">Material</div>
              <div className="col">Requested quantity</div>
              <div className="col">Scheduled quantity</div>
              <div className="col">Confirmed quantity</div>
              <div className="col">Extra quantity</div>
              <div className="col">UOM</div>
              <div className="col">Timestamp</div>
              <div className="col">Status</div>
            </div>

            {filteredItems.map((row) => (
              <div className="table-row" key={row.id}>
                <div className="col material product">
                  <span className="product-icon" aria-hidden="true">
                    📦
                  </span>
                  <span>{row.material}</span>
                </div>
                <div className="col">{row.requested}</div>
                <div className="col">{row.scheduled}</div>
                <div className="col">{row.confirmed || "--"}</div>
                <div className="col">{row.extra || "--"}</div>
                <div className="col strong">{row.uom}</div>
                <div className="col strong">{row.timestamp}</div>
                <div className="col">
                  <span className={`status-chip ${row.status.toLowerCase()}`}>{row.status}</span>
                </div>
              </div>
            ))}

            {!filteredItems.length ? <div className="empty-state compact">No line items match your filter.</div> : null}
          </div>
        </Section>

        <Section title="Customer Detail" icon="👤">
          <FieldGrid
            fields={[
              { label: "Customer Reference", value: customer.reference },
              { label: "Order Created Date", value: customer.orderCreatedDate },
              { label: "Requested Delivery Date", value: customer.requestedDeliveryDate },
              { label: "Sold to", value: customer.soldTo },
              { label: "Ship to", value: customer.shipTo },
              { label: "Billing Address", value: customer.billingAddress },
              { label: "Shipping Address", value: customer.shippingAddress },
              { label: "Remarks", value: customer.remarks },
            ]}
          />
        </Section>
      </>
    );
  }

  if (activeTab === "Offers & Coupon") {
    return (
      <Section title="Offers & Coupon" icon="🏷">
        <div className="card-stack">
          <div className="feature-card">
            <h3>Applied Offer</h3>
            <p>Dealer Growth Bonus is reserved for this order and will be applied during invoice posting.</p>
            <div className="feature-meta">
              <span>Discount Type: Volume linked</span>
              <span>Expected benefit: 2.5%</span>
            </div>
          </div>
          <div className="feature-card">
            <h3>Coupon Status</h3>
            <p>No manual coupon is attached. This screen is ready for coupon validation once the backend endpoint is connected.</p>
          </div>
        </div>
      </Section>
    );
  }

  if (activeTab === "Module") {
    return (
      <Section title="Linked Modules" icon="🧩">
        <div className="list-grid">
          {[
            ["Sales", "Connected to Sales Order SO-1754"],
            ["Production", "Linked to Production Order PO-1120"],
            ["Inventory", "Transfer order STO-1250 reserved"],
            ["Finance", "Advance payment rule available"],
          ].map(([label, value]) => (
            <div className="mini-panel" key={label}>
              <strong>{label}</strong>
              <span>{value}</span>
            </div>
          ))}
        </div>
      </Section>
    );
  }

  if (activeTab === "Stock Reservation") {
    const reserved = filteredItems.reduce((sum, item) => sum + item.scheduled, 0);
    const requested = filteredItems.reduce((sum, item) => sum + item.requested, 0);

    return (
      <Section title="Stock Reservation" icon="📊">
        <div className="stats-row">
          <div className="stat-card">
            <span className="stat-label">Requested units</span>
            <strong>{requested}</strong>
          </div>
          <div className="stat-card">
            <span className="stat-label">Reserved units</span>
            <strong>{reserved}</strong>
          </div>
          <div className="stat-card">
            <span className="stat-label">Coverage</span>
            <strong>{requested ? `${Math.round((reserved / requested) * 100)}%` : "0%"}</strong>
          </div>
        </div>
      </Section>
    );
  }

  if (activeTab === "Documents") {
    return (
      <Section title="Documents" icon="📁">
        <div className="list-grid">
          {[
            ["Sales order PDF", "Ready to download"],
            ["Material specification", "Uploaded by sales team"],
            ["Dispatch checklist", "Pending creation"],
          ].map(([name, status]) => (
            <div className="mini-panel" key={name}>
              <strong>{name}</strong>
              <span>{status}</span>
            </div>
          ))}
        </div>
        <p className="section-footnote">{documentCount} document entries are currently visible in this mock screen.</p>
      </Section>
    );
  }

  if (activeTab === "Info") {
    return (
      <Section title="System Info" icon="ℹ">
        <div className="info-grid">
          <div className="mini-panel">
            <strong>Last sync</strong>
            <span>Today, 10:42 AM</span>
          </div>
          <div className="mini-panel">
            <strong>Created by</strong>
            <span>Loknath_Mukherjee</span>
          </div>
          <div className="mini-panel">
            <strong>Source</strong>
            <span>OMS staging workflow</span>
          </div>
          <div className="mini-panel">
            <strong>UI type</strong>
            <span>Interactive React implementation</span>
          </div>
        </div>
      </Section>
    );
  }

  if (activeTab === "Comment") {
    return (
      <Section title="Comment" icon="💬">
        <div className="comment-composer">
          <textarea
            value={commentDraft}
            onChange={(event) => onCommentDraftChange(event.target.value)}
            placeholder="Add an internal note for this order"
          />
          <button className="primary-button large" onClick={onAddComment}>
            Add Comment
          </button>
        </div>

        <div className="comment-list">
          {comments.map((comment) => (
            <article className="comment-card" key={comment.id}>
              <div className="comment-head">
                <strong>{comment.author}</strong>
                <span>{comment.time}</span>
              </div>
              <p>{comment.text}</p>
            </article>
          ))}
        </div>
      </Section>
    );
  }

  return (
    <Section title="Timeline" icon="🕒">
      <div className="timeline-expanded">
        {timeline.map((item) => (
          <div className="timeline-expanded-card" key={item.id}>
            <div className="timeline-expanded-top">
              <strong>{item.state}</strong>
              <span>{item.id}</span>
            </div>
            <p>{item.title}</p>
            <small>
              {item.date} | {item.time}
            </small>
          </div>
        ))}
      </div>
    </Section>
  );
}

export default function App() {
  const [activeTab, setActiveTab] = useState("Detail");
  const [activeRail, setActiveRail] = useState("systems");
  const [status, setStatus] = useState(baseOrder.status);
  const [selectedAction, setSelectedAction] = useState(orderActions[0]);
  const [searchValue, setSearchValue] = useState("");
  const [commentDraft, setCommentDraft] = useState("");
  const [flashMessage, setFlashMessage] = useState("Interactive React version loaded successfully.");
  const [comments, setComments] = useState([
    { id: "c1", author: "Sales Ops", time: "Today, 10:15 AM", text: "Customer asked for dispatch confirmation before noon." },
    { id: "c2", author: "Plant Team", time: "Today, 10:30 AM", text: "Material line 1 is production-ready." },
  ]);

  const order = { ...baseOrder, status };
  const customer = baseCustomer;
  const timeline = baseTimeline;

  const filteredItems = useMemo(() => {
    return baseItems.filter((item) => item.material.toLowerCase().includes(searchValue.toLowerCase().trim()));
  }, [searchValue]);

  const summaryFields = [
    { label: "Order number", value: order.id },
    { label: "Material", value: order.material },
    { label: "Total quantity", value: String(order.totalQuantity) },
    { label: "Sales organisation", value: order.salesOrganisation },
    { label: "Sales Document Type", value: order.salesDocumentType },
    { label: "Plant", value: order.plant },
    { label: "Delivery date", value: order.deliveryDate },
    { label: "Status", value: order.status, isStatus: true },
  ];

  const documentCount = 3;

  const handleActionRun = () => {
    setFlashMessage(actionMessages[selectedAction]);
  };

  const handleAddComment = () => {
    const text = commentDraft.trim();
    if (!text) return;

    setComments((current) => [
      {
        id: `c${current.length + 1}`,
        author: "You",
        time: "Just now",
        text,
      },
      ...current,
    ]);
    setCommentDraft("");
    setActiveTab("Comment");
    setFlashMessage("Comment added to the order thread.");
  };

  return (
    <div className="page-shell">
      <div className="workspace">
        <aside className="app-rail">
          <div className="rail-head">☷</div>
          <div className="rail-icons">
            {sideApps.map((item) => (
              <button
                key={item.id}
                type="button"
                className={item.id === activeRail ? "active" : ""}
                title={item.label}
                onClick={() => {
                  setActiveRail(item.id);
                  setFlashMessage(`${item.label} app selected.`);
                }}
              >
                {item.icon}
              </button>
            ))}
          </div>
        </aside>

        <main className="main-app">
          <header className="topbar">
            <div className="brand-wrap">
              <div className="brand">Aludecor</div>
              <span className="brand-subtitle">Order Management Workspace</span>
            </div>
            <div className="topbar-actions">
              <button className="square-button" type="button" onClick={() => setFlashMessage("Global search opened.")}>
                ⌕
              </button>
              <div className="divider" />
              <button className="top-icon-button" type="button" onClick={() => setFlashMessage("Notifications panel opened.")}>
                🔔
              </button>
              <button className="top-icon-button" type="button" onClick={() => setFlashMessage("Calendar opened.")}>
                🗓
              </button>
              <button className="top-icon-button" type="button" onClick={() => setFlashMessage("Settings opened.")}>
                ⚙
              </button>
              <div className="divider" />
              <div className="profile-avatar">A</div>
            </div>
          </header>

          <div className="header-strip">
            <div className="header-title">
              <div className="breadcrumb">Dashboard / Production order / OD#-1001 »</div>
              <h1>{order.id}</h1>
              <div className="status-pill">
                <span>●</span>
                <span>{order.status}</span>
              </div>
            </div>

            <div className="header-tools">
              <button className="icon-button" type="button" onClick={() => setFlashMessage("Print flow triggered.")}>
                🖨
              </button>
              <button className="icon-button" type="button" onClick={() => setFlashMessage("Order data refreshed from cache.")}>
                ↻
              </button>

              <select
                className="outline-select"
                value={status}
                onChange={(event) => {
                  setStatus(event.target.value);
                  setFlashMessage(`Order status changed to ${event.target.value}.`);
                }}
              >
                {orderStatuses.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>

              <select className="outline-select action-select" value={selectedAction} onChange={(event) => setSelectedAction(event.target.value)}>
                {orderActions.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>

              <button className="primary-button" type="button" onClick={handleActionRun}>
                Run Action
              </button>
            </div>
          </div>

          <div className="flash-banner" role="status">
            {flashMessage}
          </div>

          <div className="screen-grid">
            <aside className="left-panel">
              <section className="summary-card">
                <div className="panel-heading">
                  <h2>Summary</h2>
                  <span>{activeRail}</span>
                </div>
                <div className="summary-grid">
                  {summaryFields.map((field) => (
                    <div className="summary-item" key={field.label}>
                      <div className="field-label">{field.label}</div>
                      {field.isStatus ? (
                        <div className="status-inline">
                          <span className="status-dot" />
                          <span className="status-text">{field.value}</span>
                        </div>
                      ) : (
                        <div className="field-value">{field.value}</div>
                      )}
                    </div>
                  ))}
                </div>
              </section>

              <section className="timeline-card">
                <div className="panel-heading">
                  <h2>Latest Activity</h2>
                  <button type="button" className="link-button" onClick={() => setActiveTab("Timeline")}>
                    View all
                  </button>
                </div>

                {timeline.map((item, index) => (
                  <div className="timeline-item" key={item.id}>
                    <div className="timeline-rail">
                      <div className="timeline-badge">📄</div>
                      {index < timeline.length - 1 && <div className="timeline-line" />}
                    </div>
                    <div className="timeline-copy">
                      <div className="timeline-title">
                        {item.state} <button type="button" className="inline-link" onClick={() => setActiveTab("Timeline")}>{`| ${item.id}`}</button>
                      </div>
                      <div className="timeline-subtitle">{item.title}</div>
                      <div className="timeline-date">
                        {item.date} <span>| {item.time}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </section>
            </aside>

            <section className="right-panel">
              <nav className="screen-tabs">
                {tabs.map((tab) => (
                  <button
                    type="button"
                    className={`screen-tab ${activeTab === tab ? "active" : ""}`}
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                  >
                    {tab}
                  </button>
                ))}
              </nav>

              <TabContent
                activeTab={activeTab}
                order={order}
                customer={customer}
                filteredItems={filteredItems}
                searchValue={searchValue}
                onSearchChange={setSearchValue}
                comments={comments}
                commentDraft={commentDraft}
                onCommentDraftChange={setCommentDraft}
                onAddComment={handleAddComment}
                timeline={timeline}
                documentCount={documentCount}
              />
            </section>
          </div>

        </main>
      </div>
    </div>
  );
}
