export default function AdminPetsLoading() {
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

        <div className="admin-filter-bar skeleton-card">
          <div className="skeleton-line search-bar" />
          <div className="skeleton-tabs-row">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="skeleton-pill" />
            ))}
          </div>
        </div>

        <div className="admin-pets-grid">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="admin-pet-manage-card skeleton-card">
              <div className="skeleton-image-box" />
              <div className="skeleton-pet-details">
                <div className="skeleton-line short" />
                <div className="skeleton-line title" />
                <div className="skeleton-line caption" />
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
