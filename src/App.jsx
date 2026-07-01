import { useState } from "react";
import ProgressBar from "./components/ProgressBar";
import Step1Personal from "./components/Step1Personal";
import Step2Role from "./components/Step2Role";
import Step3Cover from "./components/Step3Cover";
import Step4Review from "./components/Step4Review";
import SuccessScreen from "./components/SuccessScreen";

const INITIAL_FORM = {
  name: '' , 
  email: '' , phone: '' , position: '' , 
  experience: '' , skills:[] , coverNote: '' 
};

function App(){
  const [form , setForm] = useState(INITIAL_FORM);
  const [step , setStep] = useState(1);
  const [errors , setErrors] = useState({});
  const [submitted , setSubmitted] = useState(false);

  function handleChange(e){
    const{name , value} = e.target;
    setForm(prev => ({...prev , [name]: value}));
    setErrors(prev => ({...prev , [name] : ''}));
  }

  function handleSkillToggle(skill){
    setForm(prev => ({...prev , 
      skills: prev.skills.includes(skill) ?
      prev.skills.filter(s => s !== skill) :
      [...prev.skills , skill ],
    }));
    setErrors(prev => ({...prev , skills: ''}));
  }

  function validateStep1(){
    const e = {};
    if(!form.name.trim()) e.name = 'Name is Required';
    if(!form.email.includes('@')) e.email = 'Enter a valid email';
    if(form.phone.trim().length < 7) e.phone = 'Phone number is required';
    setErrors(e);
    return Object.keys(e).length === 0;

  }

  function validateStep2(){
    const e = {};
    if(!form.position.trim()) e.position = 'Position is required';
    if(!form.experience)  e.experience = 'Select your experience';
    if(form.skills.length ===0 ) e.skills = 'select at least one skill';
    setErrors(e);
    return Object.keys(e).length ===0;
  }

  function validateStep3(){
    const e ={};
    if(form.coverNote.trim().length < 20)
      e.coverNote = 'Write at leat 20 character';
    setErrors(e);
    return Object.keys(e).length ===0;
  }

  function handleNext(){
    if(step ===1  && !validateStep1()) return;
    if(step ===2 && !validateStep2()) return;
    if(step===3 && !validateStep3()) return;

    setErrors({});
    setStep(prev => prev +1);
  }

  function handleBack(){
    setErrors({});
    setStep(prev => prev-1);
  }

  function handleSubmit(){
    setSubmitted(true);
  }

  function handleReset(){
    setForm(INITIAL_FORM);
    setErrors({});
    setStep(1);
    setSubmitted(false);
  }

  if(submitted){
    return(
      <div className="page">
        <SuccessScreen
        name = {form.name} onReset = {handleReset}
        />
      </div>
    );
  }

  return (
    <div className="page">
      <div className="card">
        <ProgressBar
          current={step} total={4}
        />
        {step === 1 && (<Step1Personal
          form={form} onChange={handleChange} errors={errors}
        />)}
        {step === 2 && (
          <Step2Role
          form={form}
          onChange={handleChange}
          onSkillToggle={handleSkillToggle}
          errors = {errors}/>
        )} 

        {step ===3 && (
          <Step3Cover 
          form= {form}
          onChange={handleChange}
          errors= {errors}/>
        )}
        {step ===4 && (
          <Step4Review
          form={form}/>
        )}

        <div className="btn-row">
          {step > 1 && (
            <button className="btn secondary" onClick={handleBack}>
              Back
            </button>
          )} 
          {step <4 && (
            <button className="btn primary" onClick={handleNext}>
              {step === 3 ? 'Review' : 'Next'} 
            </button>

          )}

          {step ===4 && (
            <button className="btn success" onClick={handleSubmit}>
              Submit
            </button>
          )}
        </div>

      </div>
    </div>
  );
}

export default App;