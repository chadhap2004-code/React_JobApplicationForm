function ProgressBar({ current, total }) {
    return (
        <div className="progress-wrapper">
            <div className="progress-bars">
                {Array.from({ length: total }, (_, i) => (
                    <div
                        key={i}
                        className={`progress-segment ${i < current ? 'filled' : ''}`} />


                ))}

            </div>
            <p className="step-label">Step {current} of {total}</p>
        </div>
    );
}
export default ProgressBar;