// src/DashboardPage.jsx
import React, { useEffect, useRef, useState } from 'react';
import Chart from 'chart.js/auto';
import ChartDataLabels from 'chartjs-plugin-datalabels';
import './DashboardPage.css';

Chart.register(ChartDataLabels);

const SECTOR_IMAGES = {
    Tech: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=2072&auto=format&fit=crop',
    Healthcare: 'https://images.unsplash.com/photo-1505751172876-fa1923c5c528?q=80&w=2070&auto=format&fit=crop',
    Finance: 'https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?q=80&w=2070&auto=format&fit=crop',
    Marketing: 'https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=2070&auto=format&fit=crop'
};

const manualJobData = [
    { title: 'Senior Software Engineer (Java)', company: 'Google', location: 'Mountain View, CA, USA', country: 'USA', platformName: 'JSearch', sector: 'Tech' },
    { title: 'Data Scientist', company: 'Microsoft', location: 'Bangalore, KA, India', country: 'India', platformName: 'JSearch', sector: 'Tech' },
    { title: 'Cloud DevOps Engineer', company: 'Amazon AWS', location: 'Seattle, WA, USA', country: 'USA', platformName: 'JSearch', sector: 'Tech' },
    { title: 'Product Manager, AI', company: 'NVIDIA', location: 'Santa Clara, CA, USA', country: 'USA', platformName: 'JSearch', sector: 'Tech' },
    { title: 'Backend Developer', company: 'Swiggy', location: 'Bangalore, KA, India', country: 'India', platformName: 'JSearch', sector: 'Tech' },
    { title: 'Cybersecurity Analyst', company: 'Deloitte', location: 'Hyderabad, TS, India', country: 'India', platformName: 'JSearch', sector: 'Tech' },
    { title: 'Frontend Developer', company: 'Meta', location: 'London, UK', country: 'UK', platformName: 'Adzuna', sector: 'Tech' },
    { title: 'Registered Nurse', company: 'Mayo Clinic', location: 'Rochester, MN, USA', country: 'USA', platformName: 'JSearch', sector: 'Healthcare' },
    { title: 'Medical Researcher', company: 'Pfizer', location: 'Remote', country: 'Remote', platformName: 'Remotive', sector: 'Healthcare' },
    { title: 'Hospital Administrator', company: 'Apollo Hospitals', location: 'Chennai, TN, India', country: 'India', platformName: 'Naukri', sector: 'Healthcare' },
    { title: 'Surgeon', company: 'Fortis', location: 'Delhi, India', country: 'India', platformName: 'JSearch', sector: 'Healthcare' },
    { title: 'Investment Banker', company: 'JP Morgan', location: 'New York, USA', country: 'USA', platformName: 'LinkedIn', sector: 'Finance' },
    { title: 'Financial Analyst', company: 'Goldman Sachs', location: 'Bangalore, India', country: 'India', platformName: 'JSearch', sector: 'Finance' },
    { title: 'Chartered Accountant', company: 'Deloitte', location: 'Mumbai, India', country: 'India', platformName: 'Naukri', sector: 'Finance' },
    { title: 'Digital Marketing Manager', company: 'Ogilvy', location: 'Mumbai, India', country: 'India', platformName: 'Naukri', sector: 'Marketing' },
    { title: 'SEO Specialist', company: 'Moz', location: 'Remote', country: 'Remote', platformName: 'Remotive', sector: 'Marketing' },
    { title: 'Brand Manager', company: 'Unilever', location: 'London, UK', country: 'UK', platformName: 'Adzuna', sector: 'Marketing' }
];

function getTopN(items, topN) {
    const counts = {};
    items.forEach(item => {
        if (item && typeof item === 'string') {
            const cleanedItem = item.trim();
            if (cleanedItem) counts[cleanedItem] = (counts[cleanedItem] || 0) + 1;
        }
    });
    const sorted = Object.entries(counts).sort(([, a], [, b]) => b - a);
    const topItems = sorted.slice(0, topN);
    return { labels: topItems.map(item => item[0]), data: topItems.map(item => item[1]) };
}

function categorizeJobField(title) {
    if (!title) return 'Other';
    const t = title.toLowerCase();
    if (t.includes('data') || t.includes('analyst')) return 'Data & Analytics';
    if (t.includes('engineer') || t.includes('developer') || t.includes('java')) return 'Engineering';
    if (t.includes('product')) return 'Product Mgmt';
    if (t.includes('cyber') || t.includes('security')) return 'Security';
    if (t.includes('nurse')) return 'Nursing';
    if (t.includes('doctor') || t.includes('surgeon')) return 'Medical Practitioner';
    if (t.includes('banker') || t.includes('investment')) return 'Investment Banking';
    if (t.includes('accountant') || t.includes('tax')) return 'Accounting';
    if (t.includes('marketing') || t.includes('seo') || t.includes('brand')) return 'Marketing & Content';
    return 'General / Other';
}

function DashboardPage() {
    const [selectedSector, setSelectedSector] = useState(null);
    const jobFieldsChartRef = useRef(null);
    const companyChartRef = useRef(null);
    const countryChartRef = useRef(null);
    const indiaRemoteChartRef = useRef(null);
    const globalRemoteChartRef = useRef(null);
    const sourceChartRef = useRef(null);
    const chartInstances = useRef({});

    useEffect(() => {
        if (!selectedSector) return;
        const filteredData = manualJobData.filter(job => job.sector === selectedSector);

        function renderChart(canvasRef, chartId, type, labels, data, options = {}) {
            if (!canvasRef.current) return;
            const ctx = canvasRef.current.getContext('2d');
            if (chartInstances.current[chartId]) chartInstances.current[chartId].destroy();

            if (labels.length === 0) { labels = ['No Data']; data = [0]; }

            chartInstances.current[chartId] = new Chart(ctx, {
                type: type,
                data: {
                    labels: labels,
                    datasets: [{
                        label: 'Count',
                        data: data,
                        backgroundColor: options.colors,
                        borderColor: '#fff',
                        borderWidth: 2,
                        borderRadius: 6,
                        hoverOffset: 8
                    }]
                },
                options: {
                    animation: { duration: 1000, easing: 'easeOutQuart', delay: (c) => c.dataIndex * 100 },
                    indexAxis: options.indexAxis || 'x',
                    responsive: true,
                    maintainAspectRatio: false,
                    layout: { padding: 10 },
                    plugins: {
                        legend: { display: type === 'pie' || type === 'doughnut', position: 'bottom', labels: { usePointStyle: true, padding: 20 } },
                        tooltip: { backgroundColor: '#1e293b', padding: 12, cornerRadius: 8, displayColors: false },
                        datalabels: {
                            color: (type === 'pie' || type === 'doughnut') ? '#fff' : '#475569',
                            font: { weight: 'bold' },
                            display: (ctx) => ctx.dataset.data[ctx.dataIndex] > 0 && labels[0] !== 'No Data'
                        }
                    },
                    scales: (type === 'pie' || type === 'doughnut') ? {} : {
                        x: { grid: { display: false } },
                        y: { grid: { color: '#f1f5f9' }, beginAtZero: true }
                    }
                }
            });
        }

        const jobFields = filteredData.map(job => categorizeJobField(job.title));
        const jobFieldsData = getTopN(jobFields, 7);
        renderChart(jobFieldsChartRef, 'jobFieldsChart', 'bar', jobFieldsData.labels, jobFieldsData.data, { colors: ['#3b82f6', '#60a5fa', '#93c5fd', '#bfdbfe', '#2563eb'] });

        const companyData = getTopN(filteredData.map(j => j.company), 10);
        renderChart(companyChartRef, 'companyChart', 'bar', companyData.labels, companyData.data, { indexAxis: 'y', colors: ['#10b981', '#34d399', '#6ee7b7', '#059669'] });
        
        const countries = filteredData.map(job => job.country).filter(c => c && c !== 'Remote');
        const countryData = getTopN(countries, 5);
        renderChart(countryChartRef, 'countryChart', 'bar', countryData.labels, countryData.data, { indexAxis: 'y', colors: ['#f59e0b', '#fbbf24', '#fcd34d', '#d97706'] });

        const jobsInIndia = filteredData.filter(job => job.country === 'India');
        const remoteInIndiaCount = jobsInIndia.filter(job => job.location.toLowerCase().includes('remote')).length;
        renderChart(indiaRemoteChartRef, 'indiaRemoteChart', 'pie', ['On-site', 'Remote'], [jobsInIndia.length - remoteInIndiaCount, remoteInIndiaCount], { colors: ['#ef4444', '#fca5a5'] });

        const jobsOutsideIndia = filteredData.filter(job => job.country !== 'India');
        const remoteOutsideIndiaCount = jobsOutsideIndia.filter(job => job.country === 'Remote' || job.location.toLowerCase().includes('remote')).length;
        renderChart(globalRemoteChartRef, 'globalRemoteChart', 'pie', ['On-site', 'Remote'], [jobsOutsideIndia.length - remoteOutsideIndiaCount, remoteOutsideIndiaCount], { colors: ['#8b5cf6', '#c4b5fd'] });
        
        const platformData = getTopN(filteredData.map(j => j.platformName), 5);
        renderChart(sourceChartRef, 'sourceChart', 'doughnut', platformData.labels, platformData.data, { colors: ['#ec4899', '#f472b6', '#fbcfe8', '#be185d'] });
        
        return () => Object.values(chartInstances.current).forEach(chart => chart.destroy());

    }, [selectedSector]);

    if (!selectedSector) {
        return (
            <div className="selection-container animate-fade-in-up">
                <h1 className="selection-title">Market Intelligence</h1>
                <p className="selection-subtitle">Select a specific sector to unlock real-time analysis.</p>
                <div className="cards-grid">
                    <SectorCard name="Tech" icon="💻" image={SECTOR_IMAGES.Tech} onClick={() => setSelectedSector('Tech')} />
                    <SectorCard name="Healthcare" icon="🏥" image={SECTOR_IMAGES.Healthcare} onClick={() => setSelectedSector('Healthcare')} />
                    <SectorCard name="Finance" icon="📈" image={SECTOR_IMAGES.Finance} onClick={() => setSelectedSector('Finance')} />
                    <SectorCard name="Marketing" icon="📢" image={SECTOR_IMAGES.Marketing} onClick={() => setSelectedSector('Marketing')} />
                </div>
            </div>
        );
    }

    const activeJobsCount = (manualJobData.filter(j => j.sector === selectedSector).length * 150) + 342; 
    const avgSalary = selectedSector === 'Tech' ? '$95k' : selectedSector === 'Finance' ? '$88k' : '$72k';

    return (
        <div className="dashboard-page animate-fade-in-up">
            <div className="dashboard-header" style={{ backgroundImage: `url(${SECTOR_IMAGES[selectedSector]})` }}>
                <div className="header-content">
                    <div>
                        <h1>{selectedSector.toUpperCase()} ANALYTICS</h1>
                        <p>Global Market Overview & Hiring Trends</p>
                    </div>
                    <button className="back-btn" onClick={() => setSelectedSector(null)}>← Change Sector</button>
                </div>
            </div>
            
            <div className="dashboard-content">
                <div className="stats-grid">
                    <StatCard title="Total Active Jobs" value={activeJobsCount.toLocaleString()} trend="+12% vs last month" />
                    <StatCard title="Average Salary" value={avgSalary} trend="+5% vs last year" />
                    <StatCard title="Top Location" value="United States" trend="High Demand" />
                    <StatCard title="Remote Availability" value="34%" trend="Stable" />
                </div>

                <div className="dashboard-grid">
                    <div className="chart-container">
                        <h3>Most In-Demand Roles</h3>
                        <div className="chart-wrapper"><canvas ref={jobFieldsChartRef}></canvas></div>
                    </div>
                    <div className="chart-container">
                        <h3>Top Hiring Companies</h3>
                        <div className="chart-wrapper"><canvas ref={companyChartRef}></canvas></div>
                    </div>
                    <div className="chart-container">
                        <h3>Global Hotspots</h3>
                        <div className="chart-wrapper"><canvas ref={countryChartRef}></canvas></div>
                    </div>
                    <div className="chart-container">
                        <h3>Work Mode: India</h3>
                        <div className="chart-wrapper"><canvas ref={indiaRemoteChartRef}></canvas></div>
                    </div>
                    <div className="chart-container">
                        <h3>Work Mode: Global</h3>
                        <div className="chart-wrapper"><canvas ref={globalRemoteChartRef}></canvas></div>
                    </div>
                    <div className="chart-container">
                        <h3>Data Sources</h3>
                        <div className="chart-wrapper"><canvas ref={sourceChartRef}></canvas></div>
                    </div>
                </div>
            </div>
        </div>
    );
}

const SectorCard = ({ name, icon, image, onClick }) => (
    <div className="sector-card" onClick={onClick}>
        <img src={image} alt={name} className="card-bg-image" />
        <div className="card-overlay">
            <div className="card-icon">{icon}</div>
            <h3 className="card-title">{name}</h3>
        </div>
    </div>
);

const StatCard = ({ title, value, trend }) => (
    <div className="stat-card">
        <div className="stat-title">{title}</div>
        <div className="stat-value">{value}</div>
        <div className="stat-desc"><span style={{ fontSize: '1.2rem', marginRight: '5px' }}>↑</span> {trend}</div>
    </div>
);

export default DashboardPage;