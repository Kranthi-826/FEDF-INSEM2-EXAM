import { Link } from 'react-router-dom';

function Home() {
  return (
    <div className="page">
      <h1>Welcome to Our Website</h1>
      <p>This is the home page of our simple React Router website.</p>
      
      {/* Add this section to demonstrate 404 */}
      <div className="demo-section">
        <h2>Test 404 Page</h2>
        <p>Click below to see the 404 page in action:</p>
        <Link to="/invalid-page" className="test-404-btn">
          Test 404 Page
        </Link>
      </div>
      
      <div className="features">
        <h2>Features</h2>
        <ul>
          <li>Easy Navigation</li>
          <li>Responsive Design</li>
          <li>Clean UI</li>
        </ul>
      </div>
    </div>
  );
}

export default Home;