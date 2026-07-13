const ServiceCard = ({ icon, title, description }) => {
  return (
    <div className="service-card">
      <div className="icon-circle icon-circle-blue">{icon}</div>
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  )
}

export default ServiceCard
