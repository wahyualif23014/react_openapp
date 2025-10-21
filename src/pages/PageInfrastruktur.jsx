// src/pages/PageInfrastruktur.js
import React from 'react';
import { 
  dataJalanKecamatan, 
  dataFasilitasUmum, 
  dataAksesListrikAir, 
  dataTransportasi, 
  dataRingkasanInfrastruktur 
} from '../data/infrastruktur.js';

import BarChart from '../components/charts/BarChart.js';
import PieChart from '../components/charts/PieChart.js';

function PageInfrastruktur() {
  const labelsJalan = dataJalanKecamatan.map(item => item.kecamatan);
  const valuesJalan = dataJalanKecamatan.map(item => item.panjangKm);

  const labelsFasilitas = dataFasilitasUmum.map(item => item.fasilitas);
  const valuesFasilitas = dataFasilitasUmum.map(item => item.jumlah);
  const colorsFasilitas = dataFasilitasUmum.map(item => item.warna);

  const labelsListrikAir = dataAksesListrikAir.map(item => item.kategori);
  const valuesListrikAir = dataAksesListrikAir.map(item => item.persen);
  const colorsListrikAir = dataAksesListrikAir.map(item => item.warna);

  const labelsTransportasi = dataTransportasi.map(item => item.jenis);
  const valuesTransportasi = dataTransportasi.map(item => item.jumlah);

  return React.createElement(
    'main',
    { className: 'page-content' },

    React.createElement('h2',
      { style: { fontSize: '2.2rem', fontWeight: 'bold', color: '#1a222d', marginBottom: '0.5rem' } },
      'Dashboard Data Infrastruktur'
    ),
    React.createElement('p',
      { style: { fontSize: '1rem', color: '#555', marginTop: '0', marginBottom: '2rem', fontStyle: 'italic' } },
      `Data infrastruktur per ${dataRingkasanInfrastruktur.tahunData} dari ${dataRingkasanInfrastruktur.sumberData}`
    ),

    // --- Kartu Ringkasan ---
    React.createElement(
      'div',
      { className: 'chart-grid', style: { gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))' } },

      // Kartu 1: Panjang Jalan
      React.createElement(
        'div',
        { className: 'chart-card', style: { borderTop: '5px solid #36A2EB' } },
        React.createElement('h3', { style: { color: '#34495e', margin: '1rem 0 0.5rem 0', fontSize: '1.1rem' } }, 'Total Panjang Jalan'),
        React.createElement('p', { style: { fontSize: '2.2rem', fontWeight: 'bold', color: '#2c3e50', margin: '0' } },
          `${new Intl.NumberFormat('id-ID').format(dataRingkasanInfrastruktur.totalPanjangJalan)} km`
        ),
        React.createElement('p', { style: { color: '#7f8c8d', fontSize: '0.9rem' } },
          `Kondisi Baik: ${dataRingkasanInfrastruktur.kondisiBaik}%`
        )
      ),

      // Kartu 2: Akses Listrik
      React.createElement(
        'div',
        { className: 'chart-card', style: { borderTop: '5px solid #4BC0C0' } },
        React.createElement('h3', { style: { color: '#34495e', margin: '1rem 0 0.5rem 0', fontSize: '1.1rem' } }, 'Akses Listrik Rumah Tangga'),
        React.createElement('p', { style: { fontSize: '2.2rem', fontWeight: 'bold', color: '#2c3e50', margin: '0' } },
          `${dataRingkasanInfrastruktur.aksesListrik}%`
        ),
        React.createElement('p', { style: { color: '#7f8c8d', fontSize: '0.9rem' } },
          'Dari total rumah tangga'
        )
      ),

      // Kartu 3: Fasilitas Umum
      React.createElement(
        'div',
        { className: 'chart-card', style: { borderTop: '5px solid #FF9F40' } },
        React.createElement('h3', { style: { color: '#34495e', margin: '1rem 0 0.5rem 0', fontSize: '1.1rem' } }, 'Jumlah Fasilitas Umum'),
        React.createElement('p', { style: { fontSize: '2.2rem', fontWeight: 'bold', color: '#2c3e50', margin: '0' } },
          dataRingkasanInfrastruktur.totalFasilitas
        ),
        React.createElement('p', { style: { color: '#7f8c8d', fontSize: '0.9rem' } },
          'Sekolah, puskesmas, pasar, dan lainnya'
        )
      )
    ),

    // --- Grid untuk Grafik ---
    React.createElement(
      'div',
      { className: 'chart-grid' },

      // Grafik 1: Panjang Jalan per Kecamatan
      React.createElement(
        'div',
        { className: 'chart-card' },
        React.createElement(BarChart, {
          title: 'Panjang Jalan per Kecamatan',
          labels: labelsJalan,
          dataValues: valuesJalan,
          dataLabel: 'Panjang Jalan (km)',
          bgColor: 'rgba(54, 162, 235, 0.6)'
        })
      ),

      // Grafik 2: Komposisi Fasilitas Umum
      React.createElement(
        'div',
        { className: 'chart-card' },
        React.createElement(PieChart, {
          title: 'Komposisi Fasilitas Umum',
          labels: labelsFasilitas,
          dataValues: valuesFasilitas,
          dataLabel: 'Jumlah',
          backgroundColors: colorsFasilitas
        })
      ),

      // Grafik 3: Akses Listrik dan Air Bersih
      React.createElement(
        'div',
        { className: 'chart-card' },
        React.createElement(PieChart, {
          title: 'Akses Listrik dan Air Bersih',
          labels: labelsListrikAir,
          dataValues: valuesListrikAir,
          dataLabel: 'Persentase (%)',
          backgroundColors: colorsListrikAir
        })
      ),

      // Grafik 4: Sarana Transportasi
      React.createElement(
        'div',
        { className: 'chart-card' },
        React.createElement(BarChart, {
          title: 'Jumlah Sarana Transportasi',
          labels: labelsTransportasi,
          dataValues: valuesTransportasi,
          dataLabel: 'Jumlah Unit',
          bgColor: 'rgba(255, 159, 64, 0.6)'
        })
      )
    )
  );
}

export default PageInfrastruktur;
