import React, { useState } from "react";
import Header from "./components/Header";
import JobDescriptionInput from "./components/JobDescriptionInput";
import SubmitButton from "./components/SubmitButton";
import ResultsTable from "./components/ResultsTable";
import Loader from "./components/Loader";
import ErrorMessage from "./components/ErrorMessage";

function App() {
  const [jobDescription, setJobDescription] = useState("");
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState([]);
  const [error, setError] = useState("");

  const handleScreening = () => {
    if (!jobDescription.trim()) {
      setError("Please enter a Job Description");
      return;
    }

    setError("");
    setLoading(true);

    setTimeout(() => {
      setResults([
        { name: "John Doe", score: 92 },
        { name: "Jane Smith", score: 85 },
      ]);
      setLoading(false);
    }, 1500);
  };

  return (
    <>
      <Header />
      <JobDescriptionInput value={jobDescription} onChange={setJobDescription} />
      <SubmitButton onClick={handleScreening} />
      {loading && <Loader />}
      {error && <ErrorMessage message={error} />}
      {results.length > 0 && <ResultsTable data={results} />}
    </>
  );
}

export default App;
