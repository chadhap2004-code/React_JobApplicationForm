function SuccessScreen({name , onReset}){
    return(
        <div className="success-screen">
            <div className="success-icon">✓</div>
            <h2 className="success-title">Application sent!</h2>
            <p className="success-sub">
                We've received your application , {name}. we'll be in touch soon.
            </p>
            <button className="btn secondary" onClick={onReset}>
                Apply Again
            </button>
        </div>
    );
}

export default SuccessScreen;