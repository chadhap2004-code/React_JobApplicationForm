function Step1Personal({form , onChange , errors}){
    return(
        <div className="step">
            <div className="step-header">
                <h2 className="step-title">
                    Personal info
                </h2>

            </div>
            <div className="form-group">
                <label className="form-label">Full name</label>
                <input type="text"
                className={`form-input ${errors.name ? 'input-error' : ''}`}
                name = "name"
                placeholder="Your Full Name" 
                value = {form.name}
                onChange={onChange}/>
                {errors.name && <p className="error-msg">{errors.name}</p>}
            </div>
            <div className="form-group">
                <label className="form-label">Email</label>
                <input type="email" name="email" 
                className={`form-input ${errors.email ? 'input-error' : ''}`}
                placeholder="you@email.com"
                value={form.email}
                onChange={onChange} />
                {errors.email && <p className="error-msg">{errors.email}</p>}
            </div>
            <div className="form-group">
                <label className="form-label">Phone</label>
                <input type="tel" name="phone" 
                className={`form-input ${errors.phone ? 'input-error' : ''}`} 
                placeholder="+91"
                value={form.phone}
                onChange={onChange}/>
                {errors.phone && <p className="error-msg">{errors.phone}</p>}
            </div>
        </div>
    );
}
export default Step1Personal;