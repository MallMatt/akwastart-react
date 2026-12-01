function OfferCard({ badgeText, badgeClass, cardClass, title, description, price }) {
  return (
    <div className="col-md-4">
      <div className={`card offer-card ${cardClass} h-100`}>
        <div className="card-body">
          <span className={`badge ${badgeClass}`}>{badgeText}</span>
          <h3 className="card-title mt-2">{title}</h3>
          <p>{description}</p>
          <p className="mini-price">{price}</p>
        </div>
      </div>
    </div>
  );
}

export default OfferCard;