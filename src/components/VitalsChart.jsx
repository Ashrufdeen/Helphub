import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

export default function VitalsChart({ data }) {
  if (!data || data.length === 0) {
    return <div className="text-muted text-center" style={{ padding: '2rem' }}>No vitals data available.</div>;
  }

  // Format the data for the chart
  const chartData = data.map(record => {
    const date = new Date(record.timestamp);
    return {
      time: `${date.getMonth()+1}/${date.getDate()} ${date.getHours()}:00`,
      HeartRate: record.heartRate,
      Oxygen: record.oxygenLevel
    };
  });

  return (
    <div style={{ width: '100%', height: 300, marginTop: '1rem' }}>
      <ResponsiveContainer>
        <LineChart data={chartData} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis dataKey="time" tick={{ fontSize: 12 }} />
          <YAxis yAxisId="left" tick={{ fontSize: 12 }} />
          <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 12 }} domain={['dataMin - 2', 'dataMax + 2']} />
          <Tooltip 
            contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
          />
          <Legend wrapperStyle={{ fontSize: '14px', paddingTop: '10px' }} />
          <Line yAxisId="left" type="monotone" dataKey="HeartRate" stroke="#dc2626" activeDot={{ r: 8 }} strokeWidth={2} name="Heart Rate (bpm)" />
          <Line yAxisId="right" type="monotone" dataKey="Oxygen" stroke="#0284c7" strokeWidth={2} name="O2 Level (%)" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
