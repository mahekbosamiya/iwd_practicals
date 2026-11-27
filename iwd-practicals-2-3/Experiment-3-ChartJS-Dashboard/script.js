// Sample Dataset from Experiment 3
const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
const salesData = [120, 150, 180, 170, 210, 240];
const ordersData = [50, 60, 75, 68, 85, 95];

// Populate HTML Dataset Table
const datasetBody = document.getElementById('datasetBody');
months.forEach((month, index) => {
  const row = document.createElement('tr');
  row.innerHTML = `
    <td>${month}</td>
    <td>${salesData[index]}</td>
    <td>${ordersData[index]}</td>
  `;
  datasetBody.appendChild(row);
});

// 1. Line Chart: Monthly Sales Trend
const lineCtx = document.getElementById('salesLineChart').getContext('2d');
new Chart(lineCtx, {
  type: 'line',
  data: {
    labels: months,
    datasets: [
      {
        label: 'Monthly Sales',
        data: salesData,
        borderColor: '#2563eb',
        backgroundColor: 'rgba(37, 99, 235, 0.15)',
        borderWidth: 3,
        pointBackgroundColor: '#1d4ed8',
        pointRadius: 5,
        fill: true,
        tension: 0.3
      }
    ]
  },
  options: {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      title: {
        display: true,
        text: 'Monthly Sales Trend (Sample Dataset)'
      },
      legend: {
        display: true,
        position: 'top'
      },
      tooltip: {
        enabled: true
      }
    },
    scales: {
      y: {
        beginAtZero: false,
        min: 90,
        max: 270
      }
    }
  }
});

// 2. Bar Chart: Category Comparison (Sales vs. Orders)
const barCtx = document.getElementById('comparisonBarChart').getContext('2d');
new Chart(barCtx, {
  type: 'bar',
  data: {
    labels: months,
    datasets: [
      {
        label: 'Sales',
        data: salesData,
        backgroundColor: '#2563eb',
        borderRadius: 5
      },
      {
        label: 'Orders',
        data: ordersData,
        backgroundColor: '#10b981',
        borderRadius: 5
      }
    ]
  },
  options: {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      title: {
        display: true,
        text: 'Monthly Sales vs. Orders Comparison'
      },
      legend: {
        display: true,
        position: 'top'
      },
      tooltip: {
        enabled: true
      }
    },
    scales: {
      y: {
        beginAtZero: true
      }
    }
  }
});
