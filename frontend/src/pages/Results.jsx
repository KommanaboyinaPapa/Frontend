import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../services/api";

function Results() {
  const { pollId } = useParams();
  const [result, setResult] = useState(null);

  useEffect(() => {
    getResults();
  }, []);

  const getResults = async () => {
    const response = await API.get(`/vote/results/${pollId}`);
    setResult(response.data);
  };

  if (!result) {
    return <h2>Loading...</h2>;
  }

  return (
    <div className="container">
      <h1>Poll Results</h1>

      <div className="card">
        <h2>Total Votes: {result.totalVotes}</h2>
        <p>YES Votes: {result.yesVotes}</p>
        <p>NO Votes: {result.noVotes}</p>
        <p>YES Percentage: {result.yesPercentage}%</p>
        <p>NO Percentage: {result.noPercentage}%</p>
      </div>
    </div>
  );
}

export default Results;