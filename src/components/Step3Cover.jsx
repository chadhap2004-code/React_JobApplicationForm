const MAX_CHARS = 300;
function Step3Cover({form , onChange , errors}){
    const remaining = MAX_CHARS - form.coverNote.length;
    const isNearLimit = remaining < 50;
    return(
        <div className="step">
            <div className="step-header">
                <h2 className="step-title">Cover Note</h2>
            </div>
          <div className="form-group">
            <div className="label-row">
                <label className="form-label">Your message</label>
                <span className="char-count"
                style={{color : isNearLimit ? "#a32d2d" : "#7f77dd"}}>
                    {form.coverNote.length} / {MAX_CHARS}
                </span>
            </div>
            <textarea 
            className = {`form-textarea ${errors.coverNote ? 'input-error' : ''}`}
            name="coverNote"
            placeholder="Tell us why you're a great"
            value={form.coverNote}
            onChange={onChange}
            maxLength={MAX_CHARS}
            rows = {5}            />
            {errors.coverNote && <p className="error-msg">{errors.coverNote}</p>}
            </div>  

        </div>
    );
}
export default Step3Cover;