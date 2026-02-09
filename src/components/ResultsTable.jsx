export default function ResultsTable({ data }) {
  return (
    <table>
      <thead>
        <tr>
          <th>Candidate</th>
          <th>Score</th>
        </tr>
      </thead>
      <tbody>
        {data.map((c, i) => (
          <tr key={i}>
            <td>{c.name}</td>
            <td>{c.score}%</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
