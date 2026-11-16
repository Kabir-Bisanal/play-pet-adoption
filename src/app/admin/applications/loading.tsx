export default function AdminApplicationsLoading() {
  return (
    <div className="admin-page-wrapper">
      <div className="admin-header-skeleton-bar" aria-hidden="true">
        <div className="admin-progress-bar" />
      </div>

      <main className="admin-main container">
        <div className="admin-skeleton-welcome">
          <div className="skeleton-line title" />
          <div className="skeleton-line subtitle" />
        </div>

        <div className="admin-crm-kpis">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="admin-kpi-card skeleton-card">
              <div className="skeleton-circle" />
              <div className="skeleton-kpi-content">
                <div className="skeleton-line short" />
                <div className="skeleton-line number" />
                <div className="skeleton-line caption" />
              </div>
            </div>
          ))}
        </div>

        <div className="admin-filter-bar skeleton-card">
          <div className="skeleton-line search-bar" />
          <div className="skeleton-tabs-row">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="skeleton-pill" />
            ))}
          </div>
        </div>

        <div className="admin-applications-list">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="admin-app-card skeleton-card">
              <div className="skeleton-line short" />
              <div className="skeleton-line title" />
              <div className="skeleton-line paragraph" />
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
