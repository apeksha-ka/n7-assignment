import { useEffect, useState } from "react";
import heroArtwork from "./assets/hero.png";
import "./App.css";

const navItems = ["Personal", "Business", "Cards", "Pricing"];

const metrics = [
  { value: "2.8M+", label: "active customers" },
  { value: "99.98%", label: "platform uptime" },
  { value: "4.9/5", label: "average app rating" },
];

const features = [
  {
    title: "Smart spending",
    copy: "Track every payment, subscription, and transfer from one calm workspace.",
    action: "Explore insights",
    href: "#personal",
    icon: "M5 12h14M5 17h9M5 7h14",
  },
  {
    title: "Instant cards",
    copy: "Create virtual cards, set limits, and freeze risky activity in seconds.",
    action: "Manage cards",
    href: "#cards",
    icon: "M4 7h16v10H4zM4 10h16",
  },
  {
    title: "Protected growth",
    copy: "Risk signals, biometric checks, and alerts keep your money moving safely.",
    action: "See protection",
    href: "#business",
    icon: "M12 3l7 3v5c0 4.5-3 7-7 9-4-2-7-4.5-7-9V6z",
  },
];

const sections = [
  {
    id: "personal",
    eyebrow: "Personal banking",
    title: "A calmer way to manage everyday money.",
    copy: "Personal accounts combine salary deposits, savings goals, bill tracking, and real-time spend insights in one place.",
    stats: ["Goal-based savings", "Bill reminders", "Real-time alerts"],
  },
  {
    id: "business",
    eyebrow: "Business banking",
    title: "Built for founders, operators, and growing teams.",
    copy: "Invite teammates, approve payments, organize vendor spend, and keep finance workflows clear without slowing down the business.",
    stats: ["Team roles", "Vendor controls", "Export-ready reports"],
  },
  {
    id: "cards",
    eyebrow: "Cards",
    title: "Virtual and physical cards with instant controls.",
    copy: "Issue cards for subscriptions, travel, payroll, or projects. Freeze, replace, and limit spending before small issues become expensive.",
    stats: ["Virtual cards", "Spend limits", "One-tap freeze"],
  },
  {
    id: "pricing",
    eyebrow: "Pricing",
    title: "Transparent plans that scale with usage.",
    copy: "Start free for core banking workflows, then upgrade when you need advanced approvals, analytics, and higher transaction limits.",
    stats: ["Free starter", "No hidden fees", "Upgrade anytime"],
  },
];

const payments = [
  { name: "Salary", meta: "Credited today", amount: "+₹3,56,000" },
  { name: "Design tools", meta: "Monthly plan", amount: "-₹7,999" },
  { name: "Travel fund", meta: "Auto-saved", amount: "+₹35,000" },
];

const starterTransactions = [
  { id: 1, merchant: "Opening balance", type: "Credit", date: "May 31, 2026", amount: 10650000 },
  { id: 2, merchant: "Design tools", type: "Debit", date: "May 30, 2026", amount: -7999 },
  { id: 3, merchant: "Travel fund", type: "Credit", date: "May 29, 2026", amount: 35000 },
  { id: 4, merchant: "Cloud payroll", type: "Debit", date: "May 28, 2026", amount: -104500 },
];

const formatCurrency = (value) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);

const today = "May 31, 2026";

function createAccount({ name, email, type }) {
  return {
    id: crypto.randomUUID(),
    name,
    email,
    type,
    number: `N7-${Math.floor(10000000 + Math.random() * 90000000)}`,
    balance: 10650000,
    transactions: starterTransactions.map((transaction) => ({
      ...transaction,
      id: crypto.randomUUID(),
    })),
  };
}

function normalizeAccount(account) {
  return {
    id: account.id || crypto.randomUUID(),
    name: account.name || "N7 Customer",
    email: account.email || "customer@n7banking.com",
    type: account.type || "personal",
    number: account.number || `N7-${Math.floor(10000000 + Math.random() * 90000000)}`,
    balance: Number(account.balance) || 10650000,
    transactions: (account.transactions?.length ? account.transactions : starterTransactions).map((transaction) => ({
      ...transaction,
      id: transaction.id || crypto.randomUUID(),
    })),
  };
}

function Icon({ path }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
      <path d={path} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Header({ accountsCount, onOpenAccount }) {
  return (
    <header className="site-header">
      <a className="brand" href="#top" aria-label="N7 home">
        <span className="brand-mark">N7</span>
        <span>Banking</span>
      </a>

      <nav className="nav-links" aria-label="Primary navigation">
        {navItems.map((item) => (
          <a href={`#${item.toLowerCase()}`} key={item}>
            {item}
          </a>
        ))}
      </nav>

      <div className="header-actions">
        {accountsCount ? (
          <a className="secondary-button compact-button" href="#account-dashboard">
            Accounts ({accountsCount})
          </a>
        ) : null}
        <button className="header-action" type="button" onClick={onOpenAccount}>
          {accountsCount ? "New account" : "Open account"}
          <span aria-hidden="true">-&gt;</span>
        </button>
      </div>
    </header>
  );
}

function DashboardPreview() {
  return (
    <aside className="dashboard-preview" aria-label="Account overview preview">
      <div className="preview-topline">
        <span>Available balance</span>
        <span className="status-pill">Live</span>
      </div>

      <strong>₹1,06,50,000</strong>

      <div className="chart" aria-hidden="true">
        <span style={{ height: "42%" }} />
        <span style={{ height: "68%" }} />
        <span style={{ height: "54%" }} />
        <span style={{ height: "86%" }} />
        <span style={{ height: "62%" }} />
        <span style={{ height: "94%" }} />
      </div>

      <div className="payment-list">
        {payments.map((payment) => (
          <div className="payment-row" key={payment.name}>
            <span className="payment-dot" aria-hidden="true" />
            <span>
              <b>{payment.name}</b>
              <small>{payment.meta}</small>
            </span>
            <strong>{payment.amount}</strong>
          </div>
        ))}
      </div>
    </aside>
  );
}

function Hero({ onOpenAccount }) {
  return (
    <section className="hero-section" id="top">
      <div className="hero-copy">
        <p className="eyebrow">Digital banking for modern teams</p>
        <h1>Move money with clarity, control, and confidence.</h1>
        <p className="hero-subtitle">
          N7 brings accounts, cards, insights, and protection into one responsive banking experience built for people who move fast.
        </p>

        <div className="hero-actions" id="waitlist">
          <button className="primary-button" type="button" onClick={onOpenAccount}>
            Start now
            <span aria-hidden="true">-&gt;</span>
          </button>
          <a className="secondary-button" href="#features">
            View features
          </a>
        </div>
      </div>

      <div className="hero-visual" aria-label="N7 banking product preview">
        <img src={heroArtwork} alt="" width="343" height="361" loading="eager" />
        <DashboardPreview />
      </div>
    </section>
  );
}

function scrollToAccount() {
  document.getElementById("account-dashboard")?.scrollIntoView({ behavior: "smooth" });
}

function Metrics() {
  return (
    <section className="metrics-strip" aria-label="N7 performance metrics">
      {metrics.map((metric) => (
        <div key={metric.label}>
          <strong>{metric.value}</strong>
          <span>{metric.label}</span>
        </div>
      ))}
    </section>
  );
}

function Features() {
  return (
    <section className="features-section" id="features">
      <div className="section-heading">
        <p className="eyebrow">Designed for every screen</p>
        <h2>Everything feels fast, legible, and intentionally placed.</h2>
      </div>

      <div className="feature-grid">
        {features.map((feature) => (
          <article className="feature-card" key={feature.title}>
            <span className="feature-icon">
              <Icon path={feature.icon} />
            </span>
            <h3>{feature.title}</h3>
            <p>{feature.copy}</p>
            <a className="feature-link" href={feature.href}>
              {feature.action}
              <span aria-hidden="true">-&gt;</span>
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}

function ProductSections({ onOpenAccount }) {
  return (
    <section className="product-sections" aria-label="N7 product details">
      {sections.map((section, index) => (
        <article className="product-panel" id={section.id} key={section.id}>
          <div>
            <p className="eyebrow">{section.eyebrow}</p>
            <h2>{section.title}</h2>
          </div>

          <div className="panel-copy">
            <p>{section.copy}</p>
            <ul>
              {section.stats.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <button className={index === 3 ? "secondary-button" : "primary-button"} type="button" onClick={onOpenAccount}>
              {index === 3 ? "Choose plan" : "Open account"}
              <span aria-hidden="true">-&gt;</span>
            </button>
          </div>
        </article>
      ))}
    </section>
  );
}

function AccountDashboard({ accounts, activeAccountId, onSelectAccount, onTransfer, onCashAction }) {
  const [message, setMessage] = useState("");
  const account = accounts.find((item) => item.id === activeAccountId) ?? accounts[0];

  if (!account) {
    return null;
  }

  const handleTransfer = (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const recipient = formData.get("recipient").trim();
    const amount = Number(formData.get("amount"));
    const note = formData.get("note").trim() || "Money transfer";

    if (!recipient || !amount || amount <= 0) {
      setMessage("Enter a valid recipient and amount.");
      return;
    }

    if (amount > account.balance) {
      setMessage("Transfer amount is higher than the available balance.");
      return;
    }

    onTransfer({ recipient, amount, note });
    event.currentTarget.reset();
    setMessage(`Transfer sent to ${recipient}.`);
  };

  const handleCashAction = (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const amount = Number(formData.get("amount"));
    const note = formData.get("note").trim() || "Manual adjustment";
    const action = formData.get("action");

    if (!amount || amount <= 0) {
      setMessage("Enter a valid amount.");
      return;
    }

    if (action === "debit" && amount > account.balance) {
      setMessage("Debit amount is higher than the available balance.");
      return;
    }

    onCashAction({ action, amount, note });
    event.currentTarget.reset();
    setMessage(`${action === "credit" ? "Credit" : "Debit"} of ${formatCurrency(amount)} added.`);
  };

  return (
    <section className="banking-dashboard" id="account-dashboard" aria-label="Created account dashboard">
      <div className="dashboard-heading">
        <div>
          <p className="eyebrow">Online banking</p>
          <button className="secondary-button compact-button" type="button" onClick={scrollToAccount}>
            View account
          </button>
        </div>
        <h2>Your created account is ready.</h2>
      </div>

      <article className="accounts-overview">
        <div className="transactions-header">
          <h3>All created accounts</h3>
          <span>{accounts.length} total</span>
        </div>
        <div className="account-list">
          {accounts.map((item) => (
            <button
              className={item.id === account.id ? "account-list-item active" : "account-list-item"}
              type="button"
              key={item.id}
              onClick={() => onSelectAccount(item.id)}
            >
              <span>
                <b>{item.name}</b>
                <small>{item.number} • {item.type}</small>
              </span>
              <strong>{formatCurrency(item.balance)}</strong>
            </button>
          ))}
        </div>
      </article>

      <div className="banking-grid">
        <article className="account-card">
          <span className="card-label">Available balance</span>
          <strong>{formatCurrency(account.balance)}</strong>
          <div className="account-actions">
            <a className="glass-button" href="#transactions">
              View statement
            </a>
            <a className="glass-button" href="#transfer-money">
              Transfer money
            </a>
          </div>
          <dl>
            <div>
              <dt>Account holder</dt>
              <dd>{account.name}</dd>
            </div>
            <div>
              <dt>Email</dt>
              <dd>{account.email}</dd>
            </div>
            <div>
              <dt>Account type</dt>
              <dd>{account.type}</dd>
            </div>
            <div>
              <dt>Account number</dt>
              <dd>{account.number}</dd>
            </div>
          </dl>
        </article>

        <article className="transfer-panel" id="transfer-money">
          <h3>Transfer money</h3>
          <form className="account-form" onSubmit={handleTransfer}>
            <label>
              Recipient
              <input name="recipient" type="text" placeholder="Riya Sharma" required />
            </label>
            <label>
              Amount
              <input name="amount" type="number" min="1" step="1" placeholder="500" required />
            </label>
            <label>
              Note
              <input name="note" type="text" placeholder="Rent, savings, invoice" />
            </label>
            <button className="primary-button" type="submit">
              Send transfer
              <span aria-hidden="true">-&gt;</span>
            </button>
          </form>
          {message ? <p className="form-message">{message}</p> : null}
        </article>
      </div>

      <article className="quick-action-panel">
        <div>
          <h3>Credit / debit</h3>
          <p>Add money, record cash deposits, service charges, refunds, or withdrawals for the selected account.</p>
        </div>
        <form className="account-form inline-form" onSubmit={handleCashAction}>
          <label>
            Amount
            <input name="amount" type="number" min="1" step="1" placeholder="25000" required />
          </label>
          <label>
            Note
            <input name="note" type="text" placeholder="Cash deposit, ATM withdrawal" />
          </label>
          <div className="split-actions">
            <button className="credit-button" type="submit" name="action" value="credit">
              Credit
            </button>
            <button className="debit-button" type="submit" name="action" value="debit">
              Debit
            </button>
          </div>
        </form>
      </article>

      <article className="transactions-panel" id="transactions">
        <div className="transactions-header">
          <h3>Transaction history</h3>
          <span>{account.transactions.length} records</span>
        </div>
        <div className="transactions-list">
          {account.transactions.map((transaction) => (
            <div className="transaction-row" key={transaction.id}>
              <span className={transaction.amount > 0 ? "txn-dot credit" : "txn-dot"} aria-hidden="true" />
              <span>
                <b>{transaction.merchant}</b>
                <small>{transaction.date} • {transaction.type}</small>
              </span>
              <strong className={transaction.amount > 0 ? "positive" : ""}>
                {transaction.amount > 0 ? "+" : ""}
                {formatCurrency(transaction.amount)}
              </strong>
            </div>
          ))}
        </div>
      </article>
    </section>
  );
}

function AccountModal({ onClose, onCreateAccount }) {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [createdName, setCreatedName] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = formData.get("name").trim();
    const email = formData.get("email").trim();
    const type = formData.get("accountType");

    onCreateAccount(createAccount({ name, email, type }));
    setCreatedName(name);
    setIsSubmitted(true);
  };

  const closeAndShowDashboard = () => {
    onClose();
    requestAnimationFrame(() => {
      document.getElementById("account-dashboard")?.scrollIntoView({ behavior: "smooth" });
    });
  };

  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={onClose}>
      <section
        className="account-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="account-modal-title"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <button className="modal-close" type="button" onClick={onClose} aria-label="Close account form">
          x
        </button>

        <p className="eyebrow">Open account</p>
        <h2 id="account-modal-title">Create your N7 account</h2>
        <p className="modal-copy">This demo form makes the call-to-action feel complete for review. It validates required fields in the browser.</p>

        {isSubmitted ? (
          <div className="success-state" role="status">
            <strong>Account created</strong>
            <p>{createdName}, your account details, transaction history, and transfer tools are available now.</p>
            <button className="primary-button" type="button" onClick={closeAndShowDashboard}>
              View account
              <span aria-hidden="true">-&gt;</span>
            </button>
          </div>
        ) : (
          <form className="account-form" onSubmit={handleSubmit}>
            <label>
              Full name
              <input name="name" type="text" placeholder="Abhishek Gowda" required />
            </label>
            <label>
              Email address
              <input name="email" type="email" placeholder="you@example.com" required />
            </label>
            <label>
              Account type
              <select name="accountType" defaultValue="personal">
                <option value="personal">Personal account</option>
                <option value="business">Business account</option>
                <option value="cards">Cards and spend management</option>
              </select>
            </label>
            <button className="primary-button" type="submit">
              Continue
              <span aria-hidden="true">-&gt;</span>
            </button>
          </form>
        )}
      </section>
    </div>
  );
}

function App() {
  const [isAccountOpen, setIsAccountOpen] = useState(false);
  const [accounts, setAccounts] = useState(() => {
    const savedAccounts = localStorage.getItem("n7-accounts");
    if (savedAccounts) {
      return JSON.parse(savedAccounts).map(normalizeAccount);
    }

    const savedAccount = localStorage.getItem("n7-account");
    return savedAccount ? [normalizeAccount(JSON.parse(savedAccount))] : [];
  });
  const [activeAccountId, setActiveAccountId] = useState(() => {
    return localStorage.getItem("n7-active-account") || "";
  });

  useEffect(() => {
    localStorage.setItem("n7-accounts", JSON.stringify(accounts));
  }, [accounts]);

  useEffect(() => {
    if (activeAccountId) {
      localStorage.setItem("n7-active-account", activeAccountId);
    }
  }, [activeAccountId]);

  const updateActiveAccount = (updater) => {
    const targetAccountId = accounts.some((account) => account.id === activeAccountId)
      ? activeAccountId
      : accounts[0]?.id;

    setAccounts((currentAccounts) =>
      currentAccounts.map((account) =>
        account.id === targetAccountId ? updater(account) : account
      )
    );
  };

  const handleCreateAccount = (newAccount) => {
    setAccounts((currentAccounts) => [newAccount, ...currentAccounts]);
    setActiveAccountId(newAccount.id);
  };

  const handleTransfer = ({ recipient, amount, note }) => {
    updateActiveAccount((currentAccount) => ({
      ...currentAccount,
      balance: currentAccount.balance - amount,
      transactions: [
        {
          id: crypto.randomUUID(),
          merchant: recipient,
          type: note,
          date: today,
          amount: -amount,
        },
        ...currentAccount.transactions,
      ],
    }));
  };

  const handleCashAction = ({ action, amount, note }) => {
    const signedAmount = action === "credit" ? amount : -amount;

    updateActiveAccount((currentAccount) => ({
      ...currentAccount,
      balance: currentAccount.balance + signedAmount,
      transactions: [
        {
          id: crypto.randomUUID(),
          merchant: action === "credit" ? "Account credit" : "Account debit",
          type: note,
          date: today,
          amount: signedAmount,
        },
        ...currentAccount.transactions,
      ],
    }));
  };

  return (
    <>
      <main className="app-shell">
        <Header accountsCount={accounts.length} onOpenAccount={() => setIsAccountOpen(true)} />
        <Hero onOpenAccount={() => setIsAccountOpen(true)} />
        <AccountDashboard
          accounts={accounts}
          activeAccountId={activeAccountId}
          onSelectAccount={setActiveAccountId}
          onTransfer={handleTransfer}
          onCashAction={handleCashAction}
        />
        <Metrics />
        <Features />
        <ProductSections onOpenAccount={() => setIsAccountOpen(true)} />
      </main>
      {isAccountOpen ? (
        <AccountModal onClose={() => setIsAccountOpen(false)} onCreateAccount={handleCreateAccount} />
      ) : null}
    </>
  );
}

export default App;
