function Step4Review({ form }) {
    const rows = [
        { label: 'Name', value: form.name },
        { label: 'Email', value: form.email },
        { label: 'Phone', value: form.phone },
        { label: 'Position', value: form.position },
        { label: 'Experience', value: form.experience },
        { label: 'Skills', value: form.skills.join(', ') || 'none selected' },
        { label: 'Cover Note', value: form.coverNote },

    ];

    return(
        <div className="step">
            <div className="step-header">
                <h2 className="step-title">Review</h2>
                <p className="step-sub">Check everything before submitting</p>
            </div>

        <div className="review-list">
            {rows.map(({label , value}) => (
                      <div key={label} className="review-row">
            <span className="review-label">{label}</span>
            <span className="review-value">{value}</span>
          </div>
            ))}
        </div>
  
        </div>
    );
}
export default Step4Review;