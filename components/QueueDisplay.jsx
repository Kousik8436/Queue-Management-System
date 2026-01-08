import { FaPlay, FaCheck, FaTrash, FaClock, FaUserCheck, FaCheckCircle } from 'react-icons/fa';

function QueueDisplay({queue, onUpdateStatus, onRemove}) {

    const getStatusIcon = (status) => {
        switch (status) {
            case "waiting":
               return <FaClock />;
            case "serving":
               return <FaUserCheck />;
            case "completed":
               return <FaCheckCircle />;
            default:
               return <FaClock />;
        }
    }

  return (
    <div className="queue-display">
        <h2>🎯 Current Queue</h2>
        {queue.length === 0 ? (
            <div className="empty-queue">
                <div style={{fontSize: '3rem', marginBottom: '1rem'}}>📋</div>
                <p>No customers in queue</p>
                <small>Add customers using the form</small>
            </div>
        ) : (
            <div className="queue-list">
            {queue.map((customer, index) => (
                <div className="queue-item" key={customer.id} style={{animationDelay: `${index * 0.1}s`}}>
                    <div className="customer-info">
                        <h3>👤 {customer.name}</h3>
                        <p>🔧 {customer.service}</p>
                        <span className={`status ${customer.status}`}>
                            {getStatusIcon(customer.status)}
                            {customer.status}
                        </span>
                    </div>
                    <div className="actions">
                        {customer.status === 'waiting' && (
                            <button className="serve-btn" onClick={() => onUpdateStatus(customer.id, "serving")}>
                                <FaPlay /> Serve
                            </button>
                        )}
                        {customer.status === 'serving' && (
                            <button className="complete-btn" onClick={() => onUpdateStatus(customer.id, "completed")}>
                                <FaCheck /> Complete
                            </button>
                        )}
                        <button className="remove-btn" onClick={()=> onRemove(customer.id)}>
                            <FaTrash /> Remove
                        </button>
                    </div>
                </div>
            ))}
            </div>
            )}
    </div>
  );
}

export default QueueDisplay