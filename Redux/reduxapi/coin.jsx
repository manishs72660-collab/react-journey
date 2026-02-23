import React from 'react';

const Coin = ({ coin }) => {
  const cardStyle = {
    borderRadius: '16px',
    padding: '20px',
    width: '240px',
    textAlign: 'center',
    margin: '20px',
    background: 'linear-gradient(145deg, #1e1e2f, #151522)',
    boxShadow: '0 10px 25px rgba(0, 0, 0, 0.6)',
    color: '#ffffff',
    transition: 'transform 0.3s ease, box-shadow 0.3s ease',
    cursor: 'pointer'
  };

  const cardHoverStyle = {
    transform: 'translateY(-8px)',
    boxShadow: '0 15px 35px rgba(0, 0, 0, 0.8)'
  };

  const imageStyle = {
    width: '70px',
    height: '70px',
    objectFit: 'contain',
    marginBottom: '14px',
    filter: 'drop-shadow(0 0 8px rgba(255, 255, 255, 0.2))'
  };

  const titleStyle = {
    fontSize: '1.3rem',
    fontWeight: '600',
    margin: '10px 0',
    letterSpacing: '0.5px'
  };

  const priceStyle = {
    fontSize: '1rem',
    margin: '6px 0',
    color: '#00ffcc',
    fontWeight: '500'
  };

  const rankStyle = {
    fontSize: '0.9rem',
    margin: '4px 0',
    color: '#aaaaaa'
  };

  const [hover, setHover] = React.useState(false);

  return (
    <div
      style={{ ...cardStyle, ...(hover ? cardHoverStyle : {}) }}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      <img src={coin.image} alt={coin.name} style={imageStyle} />
      <h3 style={titleStyle}>{coin.name}</h3>
      <p style={priceStyle}>${coin.current_price}</p>
      <p style={rankStyle}>Market Cap Rank: #{coin.market_cap_rank}</p>
    </div>
  );
};

export default Coin;
