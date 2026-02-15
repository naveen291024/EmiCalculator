import { useEffect, useState } from 'react'
// import './App.css'

function App() {

  //cost , rateOfInterest, tenure 
  //down payment , emi loan amount 
  const [cost, setCost] = useState(0);
  const [rateOfInterest, setRateOfInterest] = useState(10);
  const [processingFee, setProcessingFee] = useState(0);
  const [tenure, setTenure] = useState(0);
  const [downPayment, setDownPayment] = useState(0);
  const [loanAmount, setLoanAmount] = useState(0);

  useEffect(() => {
     console.log('tenure changed', tenure);
     if(!(cost > 0)){
      setDownPayment(0);
      setLoanAmount(0);
     }
     const emi = calculateEmi(downPayment);
     console.log('emi', emi);
     setLoanAmount(emi ?? 0);
  },[tenure])

  const calculateEmi = (dp: number) => {
    if(!cost) return;
    const principle = cost - dp;
    const roi = rateOfInterest / 100;
    const numberOfYears = tenure / 12;
    console.log('principle', principle, 'roi', roi, 'numberOfYears', numberOfYears);
    const emi = (principle * roi * (1 + roi) ** numberOfYears) / ((1 + roi) ** numberOfYears - 1);
    console.log('emi', emi);
    return Number((emi/12).toFixed(0));
  }

  const updateEmi = (newDownPayment: number) => {
    const dp = Number(newDownPayment.toFixed(0));
    setDownPayment(dp);
    const emi = calculateEmi(dp);
    setLoanAmount(emi ?? 0);

  }

  const updateDownPayment = (e: number) => {
    if(!cost) return;
    const emi = Number(e.toFixed(0));
    setLoanAmount(emi);
    const dp = calculateDownPayment(emi);
    setDownPayment(dp ?? 0);
  }

  const calculateDownPayment = (emi: number) => {
       if(!cost) return;
        const baseEmi = calculateEmi(0);
        if (baseEmi !== undefined && baseEmi !== 0) {
           const dp = 100 - (emi / baseEmi) * 100;
           return Number(((dp / 100) * cost).toFixed(0));
    }
  }

  return (
    <div style={{display:'flex',flexDirection:'column',gap:'10px',width:'300px',justifyContent:'flex-start'}}>
    <label>Total Cost of Asset</label> 
    <input type="number" placeholder='Cost' value={cost} onChange={(e) => setCost(Number(e.target.value))}/> 
    <label>Rate of Interest in (%)</label>
    <input type="number" placeholder='Enter Rate of Interest' value={rateOfInterest} onChange={(e) => setRateOfInterest(Number(e.target.value))}/>
    <label>Processing Fee in (%)</label>
    <input type="number" placeholder='Enter Processing Fee' value={processingFee} onChange={(e)=>setProcessingFee(Number(e.target.value))}/>
    <label>Down Payment</label>
    <p>Total Down Payment : {(downPayment + (cost - downPayment) * (processingFee / 100)).toFixed(0)}</p>
    <input type="range" min={0} max={cost} value={downPayment} onChange={(e) => updateEmi(Number(e.target.value))}/>
    <div style={{display:'flex',justifyContent:'space-between',width:'100%'}}>
      <label>0%</label>
      <label>{downPayment}</label>
      <label>100%</label>
    </div>
    <label>EmiAmountPerMonth</label>
    <p>Total Loan Amount : {(loanAmount * tenure).toFixed(0)}</p>
    <input type="range" min={calculateEmi(cost)} max={calculateEmi(0)} value={loanAmount} onChange={(e)=>updateDownPayment(Number(e.target.value))}/>
    <div style={{display:'flex',justifyContent:'space-between',width:'100%'}}>
      <label>{calculateEmi(cost)}</label>
      <label>{loanAmount}</label>
      <label>{calculateEmi(0)}</label>
    </div>
    <div >
      <label>Tenure</label>
      <div style={{display:'flex',gap:'10px'}}>
      <button style={{padding:'0px 10px',backgroundColor:tenure === 12 ? 'lightblue' : 'grey'}} onClick={() => setTenure(12)}>12</button>
      <button style={{padding:'0px 10px',backgroundColor:tenure === 24 ? 'lightblue' : 'grey'}} onClick={() => setTenure(24)}>24</button>
      <button style={{padding:'0px 10px',backgroundColor:tenure === 36 ? 'lightblue' : 'grey'}} onClick={() => setTenure(36)}>36</button>
      <button style={{padding:'0px 10px',backgroundColor:tenure === 48 ? 'lightblue' : 'grey'}} onClick={() => setTenure(48)}>48</button>
      </div>
    </div>
    </div>
  )
}

export default App
