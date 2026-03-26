import React, { useEffect, useState } from 'react';
import './Reports.css';

function Reports() {
    const [reports, setReports] = useState([]);
    const [filter, setFilter] = useState('All');
    const [sort, setSort] = useState('Newest');

    useEffect(() => {
        const data = JSON.parse(localStorage.getItem('analysisReports') || '[]');
        setReports(data);
    }, []);

    const filtered = reports.filter(r => filter === 'All' ? true : r.prediction === filter);

    const sorted = filtered.sort((a, b) => {
        if (sort === 'Newest') return new Date(b.timestamp) - new Date(a.timestamp);
        if (sort === 'Oldest') return new Date(a.timestamp) - new Date(b.timestamp);
        if (sort === 'Confidence') return b.confidence - a.confidence;
        return 0;
    });

    return (
        <div className="reports-container">
            <h1>Analysis Reports</h1>
            <div className="reports-controls">
                <label>Filter:
                    <select value={filter} onChange={e => setFilter(e.target.value)}>
                        <option>All</option>
                        <option>Fake</option>
                        <option>Real</option>
                    </select>
                </label>
                <label>Sort:
                    <select value={sort} onChange={e => setSort(e.target.value)}>
                        <option value="Newest">Newest</option>
                        <option value="Oldest">Oldest</option>
                        <option value="Confidence">Confidence</option>
                    </select>
                </label>
            </div>

            <div className="reports-list">
                {sorted.length === 0 && <p>No reports yet. Analyze an article to create reports.</p>}
                {sorted.map(r => (
                    <div className="report-item" key={r.id}>
                        <div className="report-main">
                            <div className="report-title">{r.input?.slice(0, 120) || '—'}</div>
                            <div className={`report-pred ${r.prediction.toLowerCase()}`}>{r.prediction}</div>
                        </div>
                        <div className="report-meta">
                            <div>Confidence: {r.confidence}%</div>
                            <div>{new Date(r.timestamp).toLocaleString()}</div>
                        </div>
                        <div className="report-explain">{r.explanation}</div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Reports;
