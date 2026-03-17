import { useEffect, useState } from "react";
import Dashboard from "./Dashboard.jsx";
import Navbar from "./Navbar.jsx";

function App() {
  const [patient, setPatient] = useState(null);

  useEffect(() => {
    async function fetchData() {
      const response = await fetch(
        "https://fedskillstest.coalitiontechnologies.workers.dev",
        {
          headers: {
            Authorization: "Basic Y29hbGl0aW9uOnNraWxscy10ZXN0"
          }
        }
      );

      const data = await response.json();
      const jessica = data.find(p => p.name === "Jessica Taylor");
      setPatient(jessica);
    }

    fetchData();
  }, []);

  if (!patient) return <div>Loading...</div>;

  return (
    <>
      <Navbar patient={patient} />
      <Dashboard patient={patient} />
    </>
  );
}

export default App;
