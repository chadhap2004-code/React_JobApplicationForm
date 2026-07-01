const SKILLS = ['React', 'node.js', 'ML/AI', 'Python', 'DSA',
    'System Design'
];

function Step2Role({form , onChange , onSkillToggle , errors}) {
    return (
        <div className="step">
            <div className="step-header">
                <h2 className="step-title">Role details</h2>

            </div>
            <div className="form-group">
                <label className="form-label">Position Applying for</label>
                <input type="text" className={`form-input ${errors.position ? 'input-error' : ''}`}
                    name="position"
                    placeholder="e.g. Frontend Develpoer"
                    value={form.position}
                    onChange={onChange}
                />
                {errors.position && <p className="error-msg">{errors.position}</p>}
            </div>

            <div className="form-group">
                <label className="form-label">Experience</label>
                <select name="experience" 
                className="form-input"
                value={form.experience}
                onChange = {onChange}>
                    <option value="">Select Experience</option>
                    <option value="0-1 year">0-1 year</option>  
                    <option value="1-3 year">1-3 year</option>    
                    <option value="3-5 year">3-5 year</option>    
                    <option value="5+ year">5+ year</option>                
                </select>
                {errors.experience && <p className="error-msg">{errors.experience}</p>}
            </div>

            <div className="form-group">
                <label className="form-label">Skills (Select all that apply)</label>

                {errors.skills && <p className="error-msg">{errors.skills}</p>}
          
            
            <div className="skills-grid">
                {SKILLS.map((skill) => (
                    <label 
                    key={skill} className="skill-label">
                        <input type="checkbox"
                        checked = {form.skills.includes(skill)}
                        onChange={() => onSkillToggle(skill)} />
                        {skill}
                    </label>
                ))}
            </div>
              </div>
        </div>
    );
}

export default Step2Role;