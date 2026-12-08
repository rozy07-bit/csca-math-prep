
:root {
  --bg: #f6f8fc;
  --surface: #ffffff;
  --surface-soft: #f0f4fa;
  --text: #162033;
  --muted: #5b6880;
  --primary: #1d4ed8;
  --primary-hover: #1e40af;
  --border: #dde4f0;
  --ok-bg: #ecfdf5;
  --ok-border: #10b981;
  --ok-text: #065f46;
  --err-bg: #fef2f2;
  --err-border: #ef4444;
  --err-text: #991b1b;
  --radius: 14px;
}

* {
  box-sizing: border-box;
}

body {
  margin: 0;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Inter, Arial, sans-serif;
  background: var(--bg);
  color: var(--text);
  line-height: 1.55;
}

.container {
  max-width: 980px;
  margin: 0 auto;
  padding: 0 20px;
}

.topbar {
  background: var(--surface);
  border-bottom: 1px solid var(--border);
  position: sticky;
  top: 0;
  z-index: 20;
}

.topbar-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: 62px;
  gap: 12px;
  flex-wrap: wrap;
}

.brand {
  border: 0;
  background: none;
  font-size: 1.1rem;
  font-weight: 800;
  color: var(--text);
  cursor: pointer;
  padding: 0;
}

.topnav {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
}

.nav-link {
  border: 1px solid transparent;
  background: none;
  color: var(--muted);
  font-weight: 600;
  font-size: 0.92rem;
  padding: 7px 12px;
  border-radius: 9px;
  cursor: pointer;
  text-decoration: none;
}

.nav-link:hover {
  color: var(--text);
  background: var(--surface-soft);
}

.telegram-pill {
  background: var(--surface-soft);
  color: var(--primary);
  border-color: #c7d7fe;
}

.main-content {
  padding-top: 28px;
  padding-bottom: 56px;
}

.view {
  display: none;
}

.view.active {
  display: block;
}

.hero {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 28px;
  margin-bottom: 20px;
}

.badge {
  display: inline-block;
  background: #eff6ff;
  color: var(--primary);
  font-weight: 700;
  font-size: 0.8rem;
  padding: 5px 10px;
  border-radius: 999px;
  margin-bottom: 10px;
}

.hero h1 {
  margin: 0 0 10px;
  font-size: 2rem;
}

.hero-desc {
  margin: 0 0 20px;
  color: var(--muted);
  max-width: 740px;
}

.hero-actions,
.about-cta-row {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
}

.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  border-radius: 10px;
  padding: 10px 16px;
  font-weight: 600;
  font-size: 0.95rem;
  cursor: pointer;
  text-decoration: none;
  border: 1px solid transparent;
}

.btn-primary {
  background: var(--primary);
  color: #fff;
}

.btn-primary:hover {
  background: var(--primary-hover);
}

.btn-secondary {
  background: var(--surface-soft);
  color: var(--text);
  border-color: var(--border);
}

.btn-ghost {
  background: transparent;
  color: var(--muted);
  padding-left: 0;
  margin-bottom: 12px;
}

.card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 22px;
  margin-bottom: 20px;
}

.progress-header {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 12px;
}

.progress-percent {
  font-size: 1.4rem;
  font-weight: 800;
  color: var(--primary);
}

.progress-track {
  height: 10px;
  background: var(--surface-soft);
  border-radius: 999px;
  overflow: hidden;
  margin: 12px 0 14px;
}

.progress-fill {
  height: 100%;
  background: var(--primary);
  transition: width 0.25s ease;
}

.progress-breakdown {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 10px;
}

.progress-item {
  background: var(--surface-soft);
  border-radius: 10px;
  padding: 10px 12px;
  font-size: 0.88rem;
}

.section-block {
  margin-bottom: 20px;
}

.section-head h2,
.card h2 {
  margin: 0 0 6px;
  font-size: 1.25rem;
}

.muted {
  color: var(--muted);
  margin: 0;
}

.modules-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 14px;
  margin-top: 14px;
}

.module-card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 18px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 12px;
}

.module-tag {
  font-size: 0.78rem;
  font-weight: 700;
  color: var(--primary);
  text-transform: uppercase;
}

.module-card h3 {
  margin: 4px 0 6px;
  font-size: 1.08rem;
}

.lessons-list {
  display: grid;
  gap: 12px;
  margin-bottom: 20px;
}

.lesson-row {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 16px 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 14px;
  flex-wrap: wrap;
}

.tabs {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  margin: 16px 0 20px;
}

.tab-btn {
  border: 1px solid var(--border);
  background: var(--surface-soft);
  color: var(--text);
  border-radius: 9px;
  padding: 8px 14px;
  font-weight: 600;
  cursor: pointer;
}

.tab-btn.active {
  background: var(--primary);
  color: #fff;
  border-color: var(--primary);
}

.theory-sub {
  border-left: 3px solid var(--primary);
  padding-left: 14px;
  margin-bottom: 16px;
}

.formula-box {
  background: var(--surface-soft);
  border: 1px solid var(--border);
  border-radius: 10px;
  padding: 10px 14px;
  margin-top: 8px;
  font-family: "Cambria Math", "Times New Roman", serif;
  font-size: 1.02rem;
}

.example-card,
.question-card {
  border: 1px solid var(--border);
  border-radius: 12px;
  padding: 16px;
  margin-bottom: 14px;
  background: #fcfdff;
}

.options-grid {
  display: grid;
  gap: 8px;
  margin-top: 10px;
}

.option-btn {
  text-align: left;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 9px;
  padding: 10px 12px;
  cursor: pointer;
  font-size: 0.95rem;
}

.option-btn.selected {
  border-color: var(--primary);
  background: #eff6ff;
  font-weight: 600;
}

.feedback {
  margin-top: 12px;
  padding: 12px 14px;
  border-radius: 10px;
  font-size: 0.92rem;
}

.feedback.ok {
  background: var(--ok-bg);
  border: 1px solid var(--ok-border);
  color: var(--ok-text);
}

.feedback.err {
  background: var(--err-bg);
  border: 1px solid var(--err-border);
  color: var(--err-text);
}

.clean-list {
  padding-left: 20px;
}

.clean-list li {
  margin-bottom: 8px;
}

.footer {
  border-top: 1px solid var(--border);
  background: var(--surface);
  padding: 18px 0;
  font-size: 0.9rem;
  color: var(--muted);
}

.footer-inner {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
}

.footer a {
  color: var(--primary);
  text-decoration: none;
  font-weight: 600;
}
