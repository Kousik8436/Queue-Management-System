import { useState } from "react"
import {FaUserPlus, FaUser, FaCog} from "react-icons/fa"

export default function QueueForm({onAdd}){
    const [name, setName] = useState("");
    const [service, setService] = useState("");

    const handleSubmit = (e) =>{
        e.preventDefault();
        //validations
        if(!name.trim() || !service.trim()) return;
        onAdd({name, service});
        setName("");
        setService("");
    }

    return (
        <>
           <form className="queue-form" onSubmit={handleSubmit}>
            <h2>📝 Add to Queue</h2>
            <div className="form-group">
                <label><FaUser /> Customer Name</label>
                <input 
                    placeholder="Enter customer name" 
                    value={name} 
                    onChange={(e)=> setName(e.target.value)} 
                    type="text"
                    required
                />
            </div>
            <div className="form-group">
                <label><FaCog /> Service Type</label>
                 <select value={service} onChange={(e)=>setService(e.target.value)} required>
                    <option value="">Select Service</option>
                    <option value="consultation">Consultation</option>
                    <option value="payment">Payment</option>
                    <option value="support">Support</option>
                 </select>
            </div>
            <button type="submit">
                <FaUserPlus/>Add Customer</button>
           </form>
        </>
    )
}