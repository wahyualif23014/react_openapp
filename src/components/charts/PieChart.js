// src/components/charts/PieChart.js
import React from 'react';
import { Pie } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend, Title } from 'chart.js';

ChartJS.register(ArcElement, Tooltip, Legend, Title);

function PieChart(props) {
  const chartData = {
    labels: props.labels,
    datasets: [
      {
        label: props.dataLabel,
        data: props.dataValues,
        backgroundColor: props.backgroundColors,
        borderColor: '#fff',
        borderWidth: 2, // Border lebih tebal
        hoverOffset: 4, // Efek hover
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom', 
        labels: {
          font: {
            size: 12,
            family: "'Segoe UI'"
          },
          padding: 20 // Jarak legenda
        }
      },
      title: {
        display: true,
        text: props.title,
        align: 'start', // Judul rata kiri
        font: {
          size: 18,
          weight: 'bold',
          family: "'Segoe UI', 'Roboto', 'Helvetica Neue', 'Arial', sans-serif"
        },
        padding: {
          top: 0,
          bottom: 20
        },
        color: '#333'
      },
      tooltip: {
        backgroundColor: '#1a222d',
        titleFont: { size: 14 },
        bodyFont: { size: 12 },
        padding: 10,
        cornerRadius: 4,
        callbacks: {
          label: function(context) {
            let label = context.label || ''; // 'Pria', 'Wanita', etc.
            if (label) {
              label += ': ';
            }
            if (context.parsed !== null) {
              label += new Intl.NumberFormat('id-ID').format(context.parsed);
            }
            return label;
          }
        }
      }
    }
  };

  return React.createElement(
    'div',
    { className: 'chart-wrapper' },
    React.createElement(Pie, { data: chartData, options: options })
  );
}

export default PieChart;