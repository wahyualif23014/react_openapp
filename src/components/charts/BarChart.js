// src/components/charts/BarChart.js
import React from 'react';
import { Bar } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

function BarChart(props) {
  const chartData = {
    labels: props.labels,
    datasets: [
      {
        label: props.dataLabel,
        data: props.dataValues,
        backgroundColor: props.bgColor || 'rgba(75, 192, 192, 0.6)',
        borderColor: props.bgColor ? props.bgColor.replace('0.6', '1') : 'rgba(75, 192, 192, 1)',
        borderWidth: 1,
        // [OPTIMASI UI] Membuat ujung bar jadi bulat
        borderRadius: 6,
        borderSkipped: false,
      },
    ],
  };

  const options = {
    responsive: true,
    // [OPTIMASI UI] Menjaga rasio agar konsisten
    maintainAspectRatio: false, 
    plugins: {
      legend: {
        display: false,
      },
      title: {
        display: true,
        text: props.title,
        align: 'start', // Judul rata kiri
        font: {
          size: 18, // Ukuran font judul
          weight: 'bold',
          family: "'Segoe UI', 'Roboto', 'Helvetica Neue', 'Arial', sans-serif"
        },
        padding: {
          top: 0,
          bottom: 20
        },
        // [OPTIMASI UI] Warna font judul
        color: '#333'
      },
      tooltip: {
        backgroundColor: '#1a222d', // Tooltip gelap
        titleFont: { size: 14 },
        bodyFont: { size: 12 },
        padding: 10,
        cornerRadius: 4,
        callbacks: {
          label: function(context) {
            let label = context.dataset.label || '';
            if (label) {
              label += ': ';
            }
            if (context.parsed.y !== null) {
              label += new Intl.NumberFormat('id-ID').format(context.parsed.y);
            }
            return label;
          }
        }
      }
    },
    // [OPTIMASI UI] Membuat chart lebih bersih
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          callback: function(value) {
            // Format angka (misal: 100000 -> 100k)
            return new Intl.NumberFormat('id-ID', { notation: "compact" }).format(value);
          },
          font: { size: 12, family: "'Segoe UI'" }
        },
        // Hilangkan garis grid di sumbu Y
        grid: {
          display: false,
          drawBorder: false,
        }
      },
      x: {
        ticks: {
          font: { size: 12, family: "'Segoe UI'" }
        },
        // Hilangkan garis grid di sumbu X
        grid: {
          display: false
        }
      }
    }
  };

  return React.createElement(
    'div',
    { className: 'chart-wrapper' }, // Wrapper ini penting
    React.createElement(Bar, { data: chartData, options: options })
  );
}

export default BarChart;