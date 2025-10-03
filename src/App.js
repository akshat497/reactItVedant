import { Route, Routes } from 'react-router-dom';
import { AboutUs } from './AboutUs';
import { Button } from './Button';
import { ContactUs } from './ContactUs';
import Header from './Header';
import { Home } from './Home';
import { Login } from './Login';
import { Student } from './Student';
import { Address } from './Address';
import Uncontrolled from './Unconteolled';
import { ErrorBoundary } from 'react-error-boundary';
import { ProtectedRoute } from './ProtectedRoute';
import ErrorComponent from './ErrorComponent';

// Fallback UI when error occurs
function ErrorFallback({ error, resetErrorBoundary }) {
  return (
    <div role="alert" style={{ border: "1px solid red", padding: "10px" }}>
      <p>Something went wrong:</p>
      <pre>{error.message}</pre>
      <button onClick={resetErrorBoundary}>Try Again</button>
    </div>
  );
}

function App() {
  let name = "vishal";

  function helloChild() {
    alert("Hello! I am parent and my child is calling this function");
  }

  return (
    // Wrap everything in one global Error Boundary
    <ErrorBoundary
      FallbackComponent={ErrorFallback}
      onReset={() => window.location.reload()} // optional reset
    >
      <>
        <Header />
        <Uncontrolled />
        <Routes>
        <Route path='/error' element={<ErrorComponent/>}/>
          <Route path='/home' element={<ProtectedRoute component={<Home />}/>} />
          <Route path='/aboutus' element={<AboutUs />} />
          <Route path='/contactus' element={<ContactUs />}>
            <Route path='address' element={<Address />} />
          </Route>
        </Routes>

        {/* Example of normal components */}
        {/* <Login/>
        <Student name={name} age={23} handleParent={helloChild}/>
        <Student name="lalit" age={23}/> */}
      </>
    </ErrorBoundary>
  );
}

export default App;
