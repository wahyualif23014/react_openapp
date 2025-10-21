// src/pages/PageEkonomi.js
import React from 'react';
import { 
  dataPDRBKecamatan, 
  dataSektorEkonomi, 
  dataTenagaKerja, 
  dataKemiskinan,
  dataRingkasanEkonomi 
} from '../data/ekonomi.js';

import BarChart from '../components/charts/BarChart.js';
import PieChart from '../components/charts/PieChart.js';

function PageEkonomi() {
  const labelsKecamatan = dataPDRBKecamatan.map(item => item.kecamatan);
  const valuesKecamatan = dataPDRBKecamatan.map(item => item.pdrb);

  const labelsSektor = dataSektorEkonomi.map(item => item.sektor);
  const valuesSektor = dataSektorEkonomi.map(item => item.kontribusi);
  const colorsSektor = dataSektorEkonomi.map(item => item.warna);

  const labelsTenagaKerja = dataTenagaKerja.map(item => item.kategori);
  const valuesTenagaKerja = dataTenagaKerja.map(item => item.jumlah);

  const labelsKemiskinan = dataKemiskinan.map(item => item.kategori);
  const valuesKemiskinan = dataKemiskinan.map(item => item.jumlah);
  const colorsKemiskinan = dataKemiskinan.map(item => item.warna);

  return React.createElement(
    'main',
    { className: 'page-content' },

    React.createElement('h2', 
      { style: { fontSize: '2.2rem', fontWeight: 'bold', color: '#1a222d', marginBottom: '0.5rem' } }, 
      'Dashboard Data Ekonomi'
    ),
    React.createElement('p', 
      { style: { fontSize: '1rem', color: '#555', marginTop: '0', marginBottom: '2rem', fontStyle: 'italic' } }, 
      `Data ekonomi per ${dataRingkasanEkonomi.tahunData} berdasarkan ${dataRingkasanEkonomi.sumberData}`
    ),

    // --- Kartu Ringkasan ---
    React.createElement(
      'div',
      { className: 'chart-grid', style: { gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))' } },

      // Kartu 1: Total PDRB
      React.createElement(
        'div',
        { className: 'chart-card', style: { borderTop: '5px solid #36A2EB' } },
        React.createElement('h3', { style: { color: '#34495e', margin: '1rem 0 0.5rem 0', fontSize: '1.1rem' } }, 'Total PDRB'),
        React.createElement('p', { style: { fontSize: '2.2rem', fontWeight: 'bold', color: '#2c3e50', margin: '0' } }, 
          `Rp ${new Intl.NumberFormat('id-ID').format(dataRingkasanEkonomi.totalPDRB)}`
        ),
        React.createElement('p', { style: { color: '#7f8c8d', fontSize: '0.9rem', marginTop: '0.5rem' } }, 
          `Pertumbuhan: ${dataRingkasanEkonomi.pertumbuhanEkonomi}%`)
      ),

      // Kartu 2: Tingkat Pengangguran
      React.createElement(
        'div',
        { className: 'chart-card', style: { borderTop: '5px solid #FF6384' } },
        React.createElement('h3', { style: { color: '#34495e', margin: '1rem 0 0.5rem 0', fontSize: '1.1rem' } }, 'Tingkat Pengangguran'),
        React.createElement('p', { style: { fontSize: '2.2rem', fontWeight: 'bold', color: '#2c3e50', margin: '0' } }, 
          `${dataRingkasanEkonomi.pengangguran}%`
        ),
        React.createElement('p', { style: { color: '#7f8c8d', fontSize: '0.9rem', marginTop: '0.5rem' } }, 
          'Dari total angkatan kerja')
      ),

      // Kartu 3: Tingkat Kemiskinan
      React.createElement(
        'div',
        { className: 'chart-card', style: { borderTop: '5px solid #FF9F40' } },
        React.createElement('h3', { style: { color: '#34495e', margin: '1rem 0 0.5rem 0', fontSize: '1.1rem' } }, 'Tingkat Kemiskinan'),
        React.createElement('p', { style: { fontSize: '2.2rem', fontWeight: 'bold', color: '#2c3e50', margin: '0' } }, 
          `${dataRingkasanEkonomi.kemiskinan}%`
        ),
        React.createElement('p', { style: { color: '#7f8c8d', fontSize: '0.9rem', marginTop: '0.5rem' } }, 
          'Dari total penduduk')
      )
    ),

    // --- Grid untuk Grafik ---
    React.createElement(
      'div',
      { className: 'chart-grid' },

      // Grafik 1: PDRB per Kecamatan (Bar Chart)
      React.createElement(
        'div',
        { className: 'chart-card' },
        React.createElement(BarChart, {
          title: 'PDRB per Kecamatan',
          labels: labelsKecamatan,
          dataValues: valuesKecamatan,
          dataLabel: 'PDRB (Juta Rupiah)',
          bgColor: 'rgba(54, 162, 235, 0.6)'
        })
      ),

      // Grafik 2: Kontribusi Sektor Ekonomi (Pie Chart)
      React.createElement(
        'div',
        { className: 'chart-card' },
        React.createElement(PieChart, {
          title: 'Kontribusi Sektor Ekonomi',
          labels: labelsSektor,
          dataValues: valuesSektor,
          dataLabel: 'Kontribusi (%)',
          backgroundColors: colorsSektor
        })
      ),

      // Grafik 3: Distribusi Tenaga Kerja (Bar Chart)
      React.createElement(
        'div',
        { className: 'chart-card' },
        React.createElement(BarChart, {
          title: 'Distribusi Tenaga Kerja Berdasarkan Sektor',
          labels: labelsTenagaKerja,
          dataValues: valuesTenagaKerja,
          dataLabel: 'Jumlah Tenaga Kerja',
          bgColor: 'rgba(255, 206, 86, 0.6)'
        })
      ),

      // Grafik 4: Statistik Kemiskinan (Pie Chart)
      React.createElement(
        'div',
        { className: 'chart-card' },
        React.createElement(PieChart, {
          title: 'Statistik Kemiskinan',
          labels: labelsKemiskinan,
          dataValues: valuesKemiskinan,
          dataLabel: 'Persentase',
          backgroundColors: colorsKemiskinan
        })
      )
    )
  );
}

export default PageEkonomi;
