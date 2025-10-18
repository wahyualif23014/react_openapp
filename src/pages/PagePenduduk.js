// src/pages/PagePenduduk.js
import React from 'react';
import { 
  dataPendudukKecamatan, 
  dataJenisKelamin, 
  dataDistribusiUsia, 
  dataPendidikan,
  dataRingkasanPenduduk 
} from '../data/penduduk.js';

import BarChart from '../components/charts/BarChart.js';
import PieChart from '../components/charts/PieChart.js';

function PagePenduduk() {
  const labelsKecamatan = dataPendudukKecamatan.map(item => item.kecamatan);
  const valuesKecamatan = dataPendudukKecamatan.map(item => item.jumlah);

  const labelsGender = dataJenisKelamin.map(item => item.label);
  const valuesGender = dataJenisKelamin.map(item => item.nilai);
  const colorsGender = dataJenisKelamin.map(item => item.warna);

  const labelsUsia = dataDistribusiUsia.map(item => item.kelompok);
  const valuesUsia = dataDistribusiUsia.map(item => item.jumlah);

  const labelsPendidikan = dataPendidikan.map(item => item.level);
  const valuesPendidikan = dataPendidikan.map(item => item.jumlah);
  const colorsPendidikan = dataPendidikan.map(item => item.warna);

  return React.createElement(
    'main',
    { className: 'page-content' }, 
    
    React.createElement('h2', 
      { style: { fontSize: '2.2rem', fontWeight: 'bold', color: '#1a222d', marginBottom: '0.5rem' } }, 
      'Dashboard Data Kependudukan'
    ),
    React.createElement('p', 
      { style: { fontSize: '1rem', color: '#555', marginTop: '0', marginBottom: '2rem', fontStyle: 'italic' } }, 
      `Data terkini per ${dataRingkasanPenduduk.tahunData} dari ${dataRingkasanPenduduk.sumberData}`
    ),
    
    React.createElement(
      'div',
      { className: 'chart-grid', style: { gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))' } }, 
      
      React.createElement(
        'div',
        { className: 'chart-card', style: { borderTop: '5px solid #36A2EB' } },
        React.createElement(
          'h3', 
          { style: { color: '#34495e', margin: '1rem 0 0.5rem 0', fontSize: '1.1rem' } }, 
          'Total Penduduk'
        ),
        React.createElement(
          'p', 
          { style: { fontSize: '2.2rem', fontWeight: 'bold', color: '#2c3e50', margin: '0' } }, 
          new Intl.NumberFormat('id-ID').format(dataRingkasanPenduduk.totalPenduduk)
        ),
        React.createElement(
          'p', 
          { style: { color: '#7f8c8d', fontSize: '0.9rem', margin: '0.5rem 0 0.5rem 0' } }, 
          `Tahun Data: ${dataRingkasanPenduduk.tahunData}`
        )
      ),
      
      // Kartu 2: Luas Wilayah
      React.createElement(
        'div',
        { className: 'chart-card', style: { borderTop: '5px solid #4BC0C0' } },
        React.createElement(
          'h3', 
          { style: { color: '#34495e', margin: '1rem 0 0.5rem 0', fontSize: '1.1rem' } }, 
          'Luas Wilayah'
        ),
        React.createElement(
          'p', 
          { style: { fontSize: '2.2rem', fontWeight: 'bold', color: '#2c3e50', margin: '0' } }, 
          `${new Intl.NumberFormat('id-ID').format(dataRingkasanPenduduk.luasWilayahKm2)} km²`
        ),
        React.createElement(
          'p', 
          { style: { color: '#7f8c8d', fontSize: '0.9rem', margin: '0.5rem 0 0.5rem 0' } }, 
          `Kepadatan: ${new Intl.NumberFormat('id-ID').format(dataRingkasanPenduduk.kepadatanPenduduk)} jiwa/km²`
        )
      ),
      
      // Kartu 3: Jenis Kelamin
      React.createElement(
        'div',
        { className: 'chart-card', style: { borderTop: '5px solid #FF9F40' } },
        React.createElement(
          'h3', 
          { style: { color: '#34495e', margin: '1rem 0 0.5rem 0', fontSize: '1.1rem' } }, 
          'Rasio Jenis Kelamin'
        ),
        React.createElement(
          'p', 
          { style: { fontSize: '2.2rem', fontWeight: 'bold', color: '#2c3e50', margin: '0' } }, 
          `${((dataJenisKelamin[0].nilai / dataRingkasanPenduduk.totalPenduduk) * 100).toFixed(1)}% Pria`
        ),
        React.createElement(
          'p', 
          { style: { color: '#7f8c8d', fontSize: '0.9rem', margin: '0.5rem 0 0.5rem 0' } }, 
          `${((dataJenisKelamin[1].nilai / dataRingkasanPenduduk.totalPenduduk) * 100).toFixed(1)}% Wanita`
        )
      )
    ),

    // --- Grid untuk Grafik (Chart Cards) ---
    React.createElement(
      'div',
      { className: 'chart-grid' }, 
      
      // Grafik 1: Penduduk per Kecamatan (Bar Chart)
      React.createElement(
        'div',
        { className: 'chart-card' },
        React.createElement(BarChart, {
          title: 'Jumlah Penduduk per Kecamatan',
          labels: labelsKecamatan,
          dataValues: valuesKecamatan,
          dataLabel: 'Jumlah Penduduk',
          bgColor: 'rgba(54, 162, 235, 0.6)' 
        })
      ),
      
      // Grafik 2: Distribusi Jenis Kelamin (Pie Chart)
      React.createElement(
        'div',
        { className: 'chart-card' },
        React.createElement(PieChart, {
          title: 'Distribusi Jenis Kelamin',
          labels: labelsGender,
          dataValues: valuesGender,
          dataLabel: 'Persentase',
          backgroundColors: colorsGender
        })
      ),

      // Grafik 3: Distribusi Usia (Bar Chart)
      React.createElement(
        'div',
        { className: 'chart-card' },
        React.createElement(BarChart, {
          title: 'Distribusi Penduduk Berdasarkan Kelompok Usia',
          labels: labelsUsia,
          dataValues: valuesUsia,
          dataLabel: 'Jumlah Penduduk',
          bgColor: 'rgba(255, 159, 64, 0.6)' 
        })
      ),

      // Grafik 4: Tingkat Pendidikan (Pie Chart)
      React.createElement(
        'div',
        { className: 'chart-card' },
        React.createElement(PieChart, {
          title: 'Tingkat Pendidikan Terakhir',
          labels: labelsPendidikan,
          dataValues: valuesPendidikan,
          dataLabel: 'Jumlah Penduduk',
          backgroundColors: colorsPendidikan
        })
      )
    )
  );
}

export default PagePenduduk;